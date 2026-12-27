import Foundation
import WebKit

// Simulator-only replacement for App/GameAPI.swift. Never contact production.
// The unmodified game displays its own local example words and guest mode.
final class GameAPI: NSObject, WKScriptMessageHandlerWithReply {
    static var script: String {
        let requested = ProcessInfo.processInfo.environment["WORD_INVADERS_SNAPSHOT_SCENE"] ?? ""
        let scene = ["start", "flight", "correction", "feedback"].contains(requested) ? requested : ""
        return """
        window.wordInvadersSnapshotScene = "\(scene)";
        const originalFetch = window.fetch.bind(window);
        window.fetch = async (path, options = {}) => {
          if (typeof path === "string" && path.startsWith("/api/")) {
            return new Response("{}", {
              status: 503, headers: {"Content-Type": "application/json"}
            });
          }
          return originalFetch(path, options);
        };
        """
    }

    func userContentController(_ controller: WKUserContentController,
                               didReceive message: WKScriptMessage,
                               replyHandler: @escaping (Any?, String?) -> Void) {
        replyHandler(["status": 503, "body": "{}"], nil)
    }
}
