import XCTest

// Initial screenshot routine only; no gameplay or learning assertions.
// Executed exclusively when the separate workflow is expressly approved.
final class CaptureScreenshots: XCTestCase {
    @MainActor
    func testCaptureStartAndFlight() {
        continueAfterFailure = false
        let app = XCUIApplication()
        setupSnapshot(app, waitForAnimations: false)
        app.launch()

        let start = app.buttons["Spiel starten"].firstMatch
        let ready = NSPredicate(format: "exists == true AND enabled == true")
        expectation(for: ready, evaluatedWith: start)
        waitForExpectations(timeout: 30)
        snapshot("01-Start", waitForLoadingIndicator: false)

        start.tap()
        let pause = app.buttons["Pause"].firstMatch
        expectation(for: ready, evaluatedWith: pause)
        waitForExpectations(timeout: 30)
        snapshot("02-Flug", waitForLoadingIndicator: false)
    }
}
