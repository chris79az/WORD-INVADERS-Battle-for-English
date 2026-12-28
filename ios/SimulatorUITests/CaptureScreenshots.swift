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
            if scene == "start" {
                Thread.sleep(forTimeInterval: 3)
                let briefing = app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", "Ziehe dein Schiff")).firstMatch
                XCTAssertTrue(briefing.waitForExistence(timeout: 10), "Steuerungshinweis fehlt")
                let bossHint = app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", "Schild schwächen")).firstMatch
                XCTAssertTrue(bossHint.exists, "Boss-Hinweis fehlt")
                snapshot(name, waitForLoadingIndicator: false)
                let heavy = app.buttons["Kanonenboot"].firstMatch
                if heavy.isHittable {
                    heavy.tap()
                    snapshot("01b-Kanonenboot", waitForLoadingIndicator: false)
                }
                XCUIDevice.shared.press(.home)
                let springboard = XCUIApplication(bundleIdentifier: "com.apple.springboard")
                let icon = springboard.icons["WORD INVADERS"].firstMatch
                if !icon.waitForExistence(timeout: 3) {
                    springboard.swipeLeft()
                }
                snapshot("00-Home", waitForLoadingIndicator: false)
                continue
            }
            snapshot(name, waitForLoadingIndicator: false)
        }
    }
}
