import Foundation
import Security

// Only the app's fixed API origin can use this device-bound credential.
struct SessionCookie: Codable {
    static let name = "__Host-word-invaders"
    let value: String
    let expires: Date

    init?(header: String, now: Date = Date()) {
        let fields = header.split(separator: ";").map { $0.trimmingCharacters(in: .whitespaces) }
        let prefix = Self.name + "="
        guard let first = fields.first, first.hasPrefix(prefix) else { return nil }
        let token = String(first.dropFirst(prefix.count))
        guard token.utf8.count == 64,
              token.utf8.allSatisfy({ (48...57).contains($0) || (97...102).contains($0) }),
              fields.contains("Path=/"), fields.contains("Secure"), fields.contains("HttpOnly"),
              fields.contains("SameSite=Strict"),
              !fields.contains(where: { $0.lowercased().hasPrefix("domain=") }),
              let age = fields.first(where: { $0.hasPrefix("Max-Age=") }),
              let seconds = Int(age.dropFirst("Max-Age=".count)),
              (1...30 * 24 * 60 * 60).contains(seconds) else { return nil }
        value = token
        expires = now.addingTimeInterval(TimeInterval(seconds))
    }

    var requestHeader: String { Self.name + "=" + value }
}

struct SessionStore {
    private let query: [String: Any]
    enum Failure: Error { case keychain }

    init(origin: String) {
        query = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: "de.obenauer.WordInvaders.session",
            kSecAttrAccount as String: origin
        ]
    }

    func read() throws -> SessionCookie? {
        var request = query
        request[kSecReturnData as String] = true
        request[kSecMatchLimit as String] = kSecMatchLimitOne
        var item: CFTypeRef?
        let status = SecItemCopyMatching(request as CFDictionary, &item)
        if status == errSecItemNotFound { return nil }
        guard status == errSecSuccess, let bytes = item as? Data else { throw Failure.keychain }
        guard let cookie = try? JSONDecoder().decode(SessionCookie.self, from: bytes),
              cookie.expires > Date() else {
            try clear()
            return nil
        }
        return cookie
    }

    func save(_ cookie: SessionCookie) throws {
        let bytes = try JSONEncoder().encode(cookie)
        let changes = [kSecValueData as String: bytes]
        let status = SecItemUpdate(query as CFDictionary, changes as CFDictionary)
        if status == errSecSuccess { return }
        guard status == errSecItemNotFound else { throw Failure.keychain }
        var item = query
        item[kSecValueData as String] = bytes
        item[kSecAttrAccessible as String] = kSecAttrAccessibleWhenUnlockedThisDeviceOnly
        guard SecItemAdd(item as CFDictionary, nil) == errSecSuccess else { throw Failure.keychain }
    }

    func clear() throws {
        let status = SecItemDelete(query as CFDictionary)
        guard status == errSecSuccess || status == errSecItemNotFound else { throw Failure.keychain }
    }
}
