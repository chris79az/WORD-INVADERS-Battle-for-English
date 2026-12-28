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

        let checkpoints = (1...12).map { String(format: "Strecke-%02d", $0) } + [
            "Grosskampfschiff", "Orbitalstation", "Forschungskreuzer", "Truemmer",
            "Parallax-Seitenwechsel", "Umlauf-vorher", "Umlauf-nachher"
        ]
        for checkpoint in checkpoints {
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

        func label(_ name: String) -> XCUIElement {
            app.descendants(matching: .any).matching(NSPredicate(format: "label == %@", name)).firstMatch
        }
        func drag(from x: CGFloat, to targetX: CGFloat) {
            let from = app.coordinate(withNormalizedOffset: CGVector(dx: x, dy: 0.65))
            let to = app.coordinate(withNormalizedOffset: CGVector(dx: targetX, dy: 0.65))
            from.press(forDuration: 0.1, thenDragTo: to)
        }

        XCTAssertTrue(label("Testkapsel bereit: window").waitForExistence(timeout: 20))
        drag(from: 0.32, to: 0.32 + 80.0 / 360.0)
        XCTAssertTrue(label("Punkte: 50").waitForExistence(timeout: 20))
        XCTAssertTrue(label("Lern-XP: 10").waitForExistence(timeout: 20))
        XCTAssertTrue(label("Testkapsel bereit: room").waitForExistence(timeout: 20))
        capture("Richtig-Angedockt")
        drag(from: 0.72, to: 0.72 - 160.0 / 360.0)
        let answer = app.buttons["Zimmer"].firstMatch
        guard ready(answer, "Wortkorrektur") else { return }
        capture("Wortkorrektur")
        let wrong = app.buttons["Haus"].firstMatch
        guard ready(wrong, "Falsche-Antwort") else { return }
        wrong.tap()
        XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", "Noch nicht richtig")).firstMatch.waitForExistence(timeout: 5))
        XCTAssertFalse(app.buttons["Weiterfliegen"].exists)
        answer.tap()
        let resume = app.buttons["Weiterfliegen"].firstMatch
        guard ready(resume, "Feedback") else { return }
        XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label BEGINSWITH %@", "Richtig! room = Zimmer")).firstMatch.waitForExistence(timeout: 5))
        capture("Korrektur-Feedback")
        resume.tap()
        XCTAssertTrue(label("Punkte: 50").waitForExistence(timeout: 10))
        XCTAssertTrue(label("Lern-XP: 10").waitForExistence(timeout: 10))
        let pause = app.buttons["Pause"].firstMatch
        guard ready(pause, "Pause") else { return }
        pause.tap()
        let continueButton = app.buttons["Weiter spielen"].firstMatch
        guard ready(continueButton, "Fortsetzen") else { return }
        capture("Pause")
        continueButton.tap()
        guard ready(pause, "Flug-fortgesetzt") else { return }
        XCTAssertFalse(continueButton.exists)
    }
}
