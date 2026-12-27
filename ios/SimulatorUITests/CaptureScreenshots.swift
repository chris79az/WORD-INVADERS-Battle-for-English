import XCTest

// One approved simulator run: normal start/flight plus a synthetic guest
// collision through the real correction UI in the simulator-only package.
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
        // Allow transient iOS onboarding banners to clear before capturing.
        // This is a fixed short settling period, not an additional run.
        Thread.sleep(forTimeInterval: 8)
        snapshot("01-Start", waitForLoadingIndicator: false)

        start.tap()
        let pause = app.buttons["Pause"].firstMatch
        expectation(for: ready, evaluatedWith: pause)
        waitForExpectations(timeout: 30)
        snapshot("02-Flug", waitForLoadingIndicator: false)

        pause.tap()
        let fixture = app.buttons["Wortkorrektur anzeigen (Simulator)"].firstMatch
        expectation(for: ready, evaluatedWith: fixture)
        waitForExpectations(timeout: 10)
        fixture.tap()

        let answer = app.buttons["Wand"].firstMatch
        expectation(for: ready, evaluatedWith: answer)
        waitForExpectations(timeout: 10)
        snapshot("03-Wortkorrektur", waitForLoadingIndicator: false)
        answer.tap()
        let resume = app.buttons["Weiterfliegen"].firstMatch
        expectation(for: ready, evaluatedWith: resume)
        waitForExpectations(timeout: 10)
        snapshot("04-Korrektur-Feedback", waitForLoadingIndicator: false)
    }
}
