import XCTest

final class CheckFlight: XCTestCase {
    @MainActor
    func testContinuousBackgroundAndScout() {
        continueAfterFailure = false
        let app = XCUIApplication()
        app.launch()

        func capture(_ name: String) {
            let attachment = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
            attachment.name = name
            attachment.lifetime = .keepAlways
            add(attachment)
        }

        let start = app.buttons["Spiel starten"].firstMatch
        let ready = XCTNSPredicateExpectation(
            predicate: NSPredicate(format: "exists == true AND enabled == true AND hittable == true"),
            object: start
        )
        XCTAssertEqual(XCTWaiter.wait(for: [ready], timeout: 20), .completed, "Spielstart muss bereit sein")
        capture("00-Start")
        start.tap()

        for checkpoint in [
            "01-Orbit", "02-Rechts-einflug", "03-Rechts-vorbei", "04-Freier-Orbit",
            "05-Links-einflug", "06-Links-vorbei", "07-Neuer-Umlauf"
        ] {
            let status = app.descendants(matching: .any).matching(NSPredicate(
                format: "label == %@ OR label BEGINSWITH %@", checkpoint, "Sichtprüfung fehlgeschlagen:"
            )).firstMatch
            guard status.waitForExistence(timeout: 32) else {
                capture("Fehler-" + checkpoint)
                XCTFail("Zeitmarke nicht erreicht: " + checkpoint)
                return
            }
            capture(checkpoint)
            XCTAssertEqual(status.label, checkpoint)
        }
    }
}
