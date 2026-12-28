import Foundation
import Security

// Only the app's fixed API origin can use this device-bound credential.
struct SessionCookie: Codable {
    static let name = "__Host-word-invaders"
    let value: String
    let expires: Date

    init?(response: HTTPURLResponse, url: URL, now: Date = Date()) {
        var headers: [String: String] = [:]
        for (key, val) in response.allHeaderFields {
            if let k = key as? String, let v = val as? String {
                headers[k] = v
            }
        }
        let cookies = HTTPCookie.cookies(withResponseHeaderFields: headers, for: url)
        guard let cookie = cookies.first(where: { $0.name == Self.name }),
              cookie.value.utf8.count == 64,
              cookie.value.utf8.allSatisfy({ (48...57).contains($0) || (97...102).contains($0) }),
              cookie.path == "/",
              cookie.isSecure,
              cookie.isHTTPOnly,
              cookie.sameSitePolicy == .sameSiteStrict,
              let host = url.host?.lowercased(),
              cookie.domain.lowercased() == host,
              let expiry = cookie.expiresDate,
              expiry > now,
              expiry <= now.addingTimeInterval(30 * 24 * 60 * 60 + 60) else {
            return nil
        }
        value = cookie.value
        expires = expiry
    }

    var requestHeader: String { Self.name + "=" + value }
}

final class SessionStore {
    private let query: [String: Any]
    private let queue = DispatchQueue(label: "de.obenauer.WordInvaders.sessionStore")
    enum Failure: Error { case keychain }

    init(origin: String) {
        query = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: "de.obenauer.WordInvaders.session",
            kSecAttrAccount as String: origin
        ]
        clearAfterReinstallIfNeeded()
    }

    func read() throws -> SessionCookie? {
        try queue.sync { try readLocked() }
    }

    func save(_ cookie: SessionCookie) throws {
        try queue.sync { try saveLocked(cookie) }
    }

    func clear() throws {
        try queue.sync { try clearLocked() }
    }

    func clearIfMatching(_ token: String) throws {
        try queue.sync {
            if try readLocked()?.value == token {
                try clearLocked()
            }
        }
    }

    private func clearAfterReinstallIfNeeded() {
        queue.sync {
            guard let dir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask).first else {
                return
            }
            let marker = dir.appendingPathComponent("session-store.marker")
            guard !FileManager.default.fileExists(atPath: marker.path) else { return }
            _ = try? clearLocked()
            try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
            try? Data("1".utf8).write(to: marker, options: .atomic)
        }
    }

    private func readLocked() throws -> SessionCookie? {
        var request = query
        request[kSecReturnData as String] = true
        request[kSecMatchLimit as String] = kSecMatchLimitOne
        var item: CFTypeRef?
        let status = SecItemCopyMatching(request as CFDictionary, &item)
        if status == errSecItemNotFound { return nil }
        guard status == errSecSuccess, let bytes = item as? Data else { throw Failure.keychain }
        guard let cookie = try? JSONDecoder().decode(SessionCookie.self, from: bytes),
              cookie.expires > Date() else {
            try clearLocked()
            return nil
        }
        return cookie
    }

    private func saveLocked(_ cookie: SessionCookie) throws {
        let bytes = try JSONEncoder().encode(cookie)
        let changes: [String: Any] = [
            kSecValueData as String: bytes,
            kSecAttrAccessible as String: kSecAttrAccessibleWhenUnlockedThisDeviceOnly
        ]
        let status = SecItemUpdate(query as CFDictionary, changes as CFDictionary)
        if status == errSecSuccess { return }
        guard status == errSecItemNotFound else { throw Failure.keychain }
        var item = query
        item[kSecValueData as String] = bytes
        item[kSecAttrAccessible as String] = kSecAttrAccessibleWhenUnlockedThisDeviceOnly
        guard SecItemAdd(item as CFDictionary, nil) == errSecSuccess else { throw Failure.keychain }
    }

    private func clearLocked() throws {
        let status = SecItemDelete(query as CFDictionary)
        guard status == errSecSuccess || status == errSecItemNotFound else { throw Failure.keychain }
    }
}
