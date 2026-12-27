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
        let view = FlightWebView(frame: .zero, configuration: config)
        view.navigationDelegate = view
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

private final class FlightWebView: WKWebView, WKNavigationDelegate {
    private var lastInsets: UIEdgeInsets?

    override func layoutSubviews() {
        super.layoutSubviews()
        guard let insets = window?.safeAreaInsets, insets != lastInsets else { return }
        lastInsets = insets
        let script = """
        document.documentElement.style.setProperty('--native-top', '\(insets.top)px');
        document.documentElement.style.setProperty('--native-bottom', '\(insets.bottom)px');
        window.dispatchEvent(new Event('resize'));
        """
        evaluateJavaScript(script)
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        lastInsets = nil
        setNeedsLayout()
    }
}
