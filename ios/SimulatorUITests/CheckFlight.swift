import XCTest

final class CheckFlight: XCTestCase {
    @MainActor
    func testOfflineGuestFlight() {
        continueAfterFailure = false
        let app = XCUIApplication()
        app.launch()

        func button(_ label: String) -> XCUIElement {
            app.buttons[label].firstMatch
        }

        func label(_ text: String) -> XCUIElement {
            app.descendants(matching: .any).matching(
                NSPredicate(format: "label == %@", text)
            ).firstMatch
        }

        func wait(_ element: XCUIElement, _ description: String) {
            XCTAssertTrue(element.waitForExistence(timeout: 20), description)
        }

        func tap(_ text: String, _ description: String) {
            let element = button(text)
            let ready = XCTNSPredicateExpectation(
                predicate: NSPredicate(format: "exists == true AND enabled == true AND hittable == true"),
                object: element
            )
            XCTAssertEqual(XCTWaiter.wait(for: [ready], timeout: 20), .completed, description)
            element.tap()
        }

        func drag(from x: CGFloat, to targetX: CGFloat) {
            let start = app.coordinate(withNormalizedOffset: CGVector(dx: x, dy: 0.65))
            let end = app.coordinate(withNormalizedOffset: CGVector(dx: targetX, dy: 0.65))
            start.press(forDuration: 0.1, thenDragTo: end)
        }

        XCTContext.runActivity(named: "Start as guest") { _ in
            tap("Spiel starten", "Start button must be enabled and reachable")
            wait(label("Testkapsel bereit: window"), "The first capsule must spawn after the start tap")
        }

        XCTContext.runActivity(named: "Drag right and dock with the correct capsule") { _ in
            drag(from: 0.32, to: 0.32 + 80.0 / 360.0)
            wait(label("Punkte: 50"), "Correct docking must award 50 points")
            wait(label("Lern-XP: 10"), "Correct docking must award 10 guest XP")
            wait(label("Testkapsel bereit: room"), "The next capsule must spawn")
        }

        XCTContext.runActivity(named: "Drag left, dock with a wrong capsule, and correct the word") { _ in
            drag(from: 0.72, to: 0.72 - 160.0 / 360.0)
            wait(app.staticTexts["Wortkorrektur"].firstMatch, "Wrong docking must open the word correction")
            tap("Haus", "The wrong correction answer should be selectable")
            wait(app.staticTexts["Noch nicht richtig. Versuch es noch einmal."].firstMatch,
                 "A wrong answer must give feedback and keep the correction open")
            XCTAssertFalse(button("Weiterfliegen").exists, "A wrong answer must not allow resuming the flight")
            tap("Zimmer", "The correct answer should be selectable")
            wait(app.staticTexts.containing(NSPredicate(format: "label BEGINSWITH %@", "Richtig! room = Zimmer")).firstMatch,
                 "The correction must display the right translation")
            tap("Weiterfliegen", "The player must be able to resume after the correction")
            wait(label("Punkte: 50"), "Correction must award no extra game points")
            wait(label("Lern-XP: 10"), "Correction must award no extra XP")
        }

        XCTContext.runActivity(named: "Pause and resume") { _ in
            tap("Pause", "Pause must be reachable after the correction")
            wait(app.staticTexts["Der Flug ist angehalten."].firstMatch, "Pause must display its overlay")
            tap("Weiter spielen", "Resume must be reachable from the pause menu")
            XCTAssertFalse(button("Weiter spielen").exists, "Resuming must close the pause menu")
            wait(button("Pause"), "Pause button must be available again after resuming")
        }
    }
}
