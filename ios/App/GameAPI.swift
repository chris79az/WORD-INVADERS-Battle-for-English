import Foundation
import WebKit

// The local game uses the existing Word Invaders API through a narrow native bridge.
// URLSession keeps the server's HttpOnly session cookie outside the JavaScript context.
final class GameAPI: NSObject, WKScriptMessageHandlerWithReply, URLSessionTaskDelegate {
    private let origin = "https://word-invaders-battle-for-english.sjczg55sg8.workers.dev"
    private let allowed: [String: Set<String>] = [
        "/api/vocabulary": ["GET"],
        "/api/catalog": ["GET"],
        "/api/profile-options": ["GET"],
        "/api/session": ["GET", "POST", "DELETE"],
        "/api/answers": ["POST"],
        "/api/sync": ["POST"]
    ]
    private let draft13: [String: Set<String>] = [
        "/api/v2/devices/pair": ["POST"], "/api/v2/devices/children": ["GET"],
        "/api/v2/sessions": ["POST"], "/api/v2/sessions/current": ["DELETE"],
        "/api/v2/me/snapshot": ["GET"], "/api/v2/me/next": ["GET"],
        "/api/v2/me/events": ["POST"], "/api/v2/me/packages": ["GET"],
        "/api/v2/me/reward": ["GET"]
    ]
    private lazy var store = SessionStore(origin: origin)
    private lazy var draftStore = Draft13Store(origin: origin)
    private lazy var session: URLSession = {
        let config = URLSessionConfiguration.ephemeral
        config.httpShouldSetCookies = false
        config.httpCookieStorage = nil
        return URLSession(configuration: config, delegate: self, delegateQueue: nil)
    }()

    static let script = """
    const originalFetch = window.fetch.bind(window);
    window.fetch = async (path, options = {}) => {
      if (typeof path !== "string" || !path.startsWith("/api/")) return originalFetch(path, options);
      const result = await window.webkit.messageHandlers.gameAPI.postMessage({
        path, method: options.method || "GET", body: options.body || ""
      });
      return new Response(result.body || null, {
        status: result.status, headers: {"Content-Type": "application/json"}
      });
    };
    """

    func userContentController(_ controller: WKUserContentController,
                               didReceive message: WKScriptMessage,
                               replyHandler: @escaping (Any?, String?) -> Void) {
        guard message.frameInfo.isMainFrame,
              let source = message.frameInfo.request.url,
              source.isFileURL,
              source.standardizedFileURL == Bundle.main.url(forResource: "index", withExtension: "html",
                                                           subdirectory: "Game")?.standardizedFileURL,
              let input = message.body as? [String: String],
              let path = input["path"], let method = input["method"],
              let components = URLComponents(string: path),
              (allowed[path]?.contains(method) == true ||
                (components.host == nil && components.scheme == nil && components.fragment == nil &&
                 draft13[components.path]?.contains(method) == true)),
              let body = input["body"], body.utf8.count <= (components.path == "/api/v2/me/events" ? 40000 : path == "/api/sync" ? 24000 : 2000),
              let url = URL(string: origin + path) else {
            replyHandler(nil, "Invalid request")
            return
        }
        var request = URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 6)
        request.httpMethod = method
        request.setValue(origin, forHTTPHeaderField: "Origin")
        if method == "POST" {
            request.httpBody = Data(body.utf8)
            request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        }
        let isDraft13 = draft13[components.path] != nil
        if isDraft13 {
            let credentials = draftStore
            let sent: [String: Draft13Store.Entry]
            do {
                sent = try credentials.read()
                let header = credentials.cookieHeader(sent)
                if !header.isEmpty { request.setValue(header, forHTTPHeaderField: "Cookie") }
            } catch {
                replyHandler(nil, "Session unavailable")
                return
            }
            session.dataTask(with: request) { data, response, error in
                guard error == nil, let http = response as? HTTPURLResponse,
                      let data, let text = String(data: data, encoding: .utf8) else {
                    replyHandler(nil, "Network error")
                    return
                }
                do {
                    try credentials.receive(http, url: url, path: components.path, method: method, sent: sent)
                    replyHandler(["status": http.statusCode, "body": text], nil)
                } catch {
                    replyHandler(nil, "Session unavailable")
                }
            }.resume()
            return
        }
        let credentials = store
        let sent: SessionCookie?
        do {
            sent = try credentials.read()
            if let sent = sent {
                request.setValue(sent.requestHeader, forHTTPHeaderField: "Cookie")
            }
        } catch {
            replyHandler(nil, "Session unavailable")
            return
        }
        session.dataTask(with: request) { data, response, error in
            guard error == nil, let http = response as? HTTPURLResponse,
                  let data, let text = String(data: data, encoding: .utf8) else {
                replyHandler(nil, "Network error")
                return
            }
            do {
                if path == "/api/session" && method == "POST" && http.statusCode == 204 {
                    guard let cookie = SessionCookie(response: http, url: url) else {
                        replyHandler(nil, "Invalid session")
                        return
                    }
                    try credentials.save(cookie)
                } else if let sent = sent, http.statusCode == 401 ||
                            (path == "/api/session" && method == "DELETE" && http.statusCode == 204) {
                    // A late reply for an old profile must never erase a newer login.
                    try credentials.clearIfMatching(sent.value)
                }
                replyHandler(["status": http.statusCode, "body": text], nil)
            } catch {
                replyHandler(nil, "Session unavailable")
            }
        }.resume()
    }

    func urlSession(_ session: URLSession, task: URLSessionTask,
                    willPerformHTTPRedirection response: HTTPURLResponse,
                    newRequest request: URLRequest,
                    completionHandler: @escaping (URLRequest?) -> Void) {
        completionHandler(nil)
    }
}
