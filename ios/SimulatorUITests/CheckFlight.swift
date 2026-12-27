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
        func ready(_ element: XCUIElement, _ name: String) -> Bool {
            let expectation = XCTNSPredicateExpectation(
                predicate: NSPredicate(format: "exists == true AND enabled == true AND hittable == true"),
                object: element
            )
            if XCTWaiter.wait(for: [expectation], timeout: 20) != .completed {
                capture("Fehler-" + name)
                XCTFail("Nicht bereit: " + name)
                return false
            }
            return true
        }

        let start = app.buttons["Spiel starten"].firstMatch
        guard ready(start, "Start") else { return }
        capture("00-Start")
        start.tap()

        for checkpoint in [
            "01-Orbit", "02-Grosskampfschiff", "03-Orbitalstation",
            "04-Forschungskreuzer", "05-Truemmer", "06-Neuer-Umlauf"
        ] {
            let status = app.buttons.matching(NSPredicate(
                format: "label == %@ OR label BEGINSWITH %@", checkpoint, "Sichtprüfung fehlgeschlagen:"
            )).firstMatch
            guard status.waitForExistence(timeout: 20) else {
                capture("Fehler-" + checkpoint)
                XCTFail("Zeitmarke nicht erreicht: " + checkpoint)
                return
            }
            let label = status.label
            capture(checkpoint)
            XCTAssertEqual(label, checkpoint)
            status.tap()
        }

        let answer = app.buttons["Wand"].firstMatch
        guard ready(answer, "Wortkorrektur") else { return }
        capture("07-Wortkorrektur")
        let wrong = app.buttons["Tür"].firstMatch
        guard ready(wrong, "Falsche-Antwort") else { return }
        wrong.tap()
        XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", "Noch nicht richtig")).firstMatch.waitForExistence(timeout: 5))
        answer.tap()
        let resume = app.buttons["Weiterfliegen"].firstMatch
        guard ready(resume, "Feedback") else { return }
        capture("08-Korrektur-Feedback")
        resume.tap()
        let pause = app.buttons["Pause"].firstMatch
        guard ready(pause, "Pause") else { return }
        pause.tap()
        let continueButton = app.buttons["Weiter spielen"].firstMatch
        guard ready(continueButton, "Fortsetzen") else { return }
        capture("09-Pause")
        continueButton.tap()
        guard ready(pause, "Flug-fortgesetzt") else { return }
    }
}
