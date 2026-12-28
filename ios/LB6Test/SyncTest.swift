import XCTest

final class SyncTest: XCTestCase {
    @MainActor
    func testOfflineRestartAndRetry() {
        continueAfterFailure = false
        let app = XCUIApplication()
        for phase in ["offline", "restart"] {
            app.launchEnvironment["LB6_PHASE"] = phase
            app.launch()
            let status = app.buttons.matching(NSPredicate(format: "label BEGINSWITH 'PASS-' OR label BEGINSWITH 'FAIL-'")).firstMatch
            guard status.waitForExistence(timeout: 40) else {
                XCTFail("No result for " + phase + ": " + app.debugDescription)
                return
            }
            XCTAssertEqual(status.label, "PASS-" + phase)
            app.terminate()
        }
    }
}
