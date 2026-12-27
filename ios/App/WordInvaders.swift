import SwiftUI
import WebKit

@main
struct WordInvaders: App {
    var body: some Scene {
        WindowGroup {
            GameView().ignoresSafeArea().statusBarHidden()
        }
    }
}

struct GameView: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        let controller = config.userContentController
        controller.addScriptMessageHandler(GameAPI(), contentWorld: .page, name: "gameAPI")
        controller.addUserScript(WKUserScript(
            source: GameAPI.script, injectionTime: .atDocumentStart, forMainFrameOnly: true
        ))
        let view = WKWebView(frame: .zero, configuration: config)
        view.isOpaque = false
        view.backgroundColor = .black
        view.scrollView.bounces = false
        view.scrollView.contentInsetAdjustmentBehavior = .never
        if let root = Bundle.main.url(forResource: "Game", withExtension: nil) {
            view.loadFileURL(root.appendingPathComponent("index.html"), allowingReadAccessTo: root)
        }
        return view
    }

    func updateUIView(_ view: WKWebView, context: Context) {}
}
