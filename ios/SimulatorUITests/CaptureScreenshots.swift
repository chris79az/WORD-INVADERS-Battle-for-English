import XCTest

// One build, one simulator, one test method. Relaunch the app in each defined
// offline scene. No brittle coordinate taps or timing-dependent collisions.
final class CaptureScreenshots: XCTestCase {
    @MainActor
    func testCaptureStartAndFlight() {
        continueAfterFailure = true
        let app = XCUIApplication()
        setupSnapshot(app, waitForAnimations: false)
        let scenes = [
            ("start", "01-Start", "Spiel starten"),
            ("flight", "02-Flug", "Pause"),
            ("correction", "03-Wortkorrektur", "Wand"),
            ("feedback", "04-Korrektur-Feedback", "Weiterfliegen")
        ]

        for (scene, name, button) in scenes {
            if app.state != .notRunning { app.terminate() }
            app.launchEnvironment["WORD_INVADERS_SNAPSHOT_SCENE"] = scene
            app.launch()
            let element = app.buttons[button].firstMatch
            let ready = XCTNSPredicateExpectation(
                predicate: NSPredicate(format: "exists == true AND enabled == true"),
                object: element
            )
            let result = XCTWaiter.wait(for: [ready], timeout: 30)
            if result != .completed {
                snapshot(name + "-Fehler", waitForLoadingIndicator: false)
                XCTFail("Screenshot-Zustand \(scene): \(button) nicht bereit. App: \(app.state.rawValue).")
                continue
            }
            if scene == "start" { Thread.sleep(forTimeInterval: 3) }
            snapshot(name, waitForLoadingIndicator: false)
        }
    }
}
