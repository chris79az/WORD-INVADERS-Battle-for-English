import Foundation
import Security

// Draft.13 has two independent, non-exportable credentials. The legacy v1 store is unchanged.
final class Draft13Store {
    static let device = "__Host-wi-v2-device"
    static let child = "__Host-wi-v2-child"
    struct Entry: Codable {
        let value: String
        let expires: Date
    }
    private let queue = DispatchQueue(label: "de.obenauer.WordInvaders.draft13")
    private let query: [String: Any]
    enum Failure: Error { case keychain, invalidCookie, sessionChanged }

    init(origin: String) {
        query = [kSecClass as String: kSecClassGenericPassword,
                 kSecAttrService as String: "de.obenauer.WordInvaders.draft13",
                 kSecAttrAccount as String: origin]
        // Keychain entries can survive uninstall; the app-local marker must not.
        if let dir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask).first {
            let marker = dir.appendingPathComponent("draft13-store.marker")
            if !FileManager.default.fileExists(atPath: marker.path) {
                try? erase()
                try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
                try? Data("1".utf8).write(to: marker, options: .atomic)
            }
        }
    }

    private func erase() throws {
        let code = SecItemDelete(query as CFDictionary)
        guard code == errSecSuccess || code == errSecItemNotFound else { throw Failure.keychain }
    }
    private func load() throws -> [String: Entry] {
        var request = query
        request[kSecReturnData as String] = true
        request[kSecMatchLimit as String] = kSecMatchLimitOne
        var item: CFTypeRef?
        let code = SecItemCopyMatching(request as CFDictionary, &item)
        if code == errSecItemNotFound { return [:] }
        guard code == errSecSuccess, let bytes = item as? Data,
              let values = try? JSONDecoder().decode([String: Entry].self, from: bytes) else { throw Failure.keychain }
        return values.filter { $0.value.expires > Date() }
    }
    private func write(_ values: [String: Entry]) throws {
        if values.isEmpty { try erase(); return }
        let bytes = try JSONEncoder().encode(values)
        let code = SecItemUpdate(query as CFDictionary, [kSecValueData as String: bytes] as CFDictionary)
        if code == errSecSuccess { return }
        guard code == errSecItemNotFound else { throw Failure.keychain }
        var item = query
        item[kSecValueData as String] = bytes
        item[kSecAttrAccessible as String] = kSecAttrAccessibleWhenUnlockedThisDeviceOnly
        guard SecItemAdd(item as CFDictionary, nil) == errSecSuccess else { throw Failure.keychain }
    }
    func read() throws -> [String: Entry] { try queue.sync { try load() } }
    func cookieHeader(_ values: [String: Entry]) -> String {
        values.map { $0.key + "=" + $0.value.value }.sorted().joined(separator: "; ")
    }
    func receive(_ response: HTTPURLResponse, url: URL, path: String, method: String,
                 sent: [String: Entry]) throws {
        try queue.sync {
            var values = try load()
            let pair = path == "/api/v2/devices/pair"
            let login = path == "/api/v2/sessions"
            let logout = path == "/api/v2/sessions/current"
            let role = login || path == "/api/v2/devices/children" ? Self.device : Self.child
            // Do not allow delayed responses to replace credentials from a newer profile.
            guard values[Self.device]?.value == sent[Self.device]?.value,
                  values[Self.child]?.value == sent[Self.child]?.value else { throw Failure.sessionChanged }
            if (pair || login) && (200...299).contains(response.statusCode) {
                var headers: [String: String] = [:]
                for (key, val) in response.allHeaderFields {
                    if let k = key as? String, let v = val as? String { headers[k] = v }
                }
                let name = pair ? Self.device : Self.child
                let maxDays: Double = pair ? 366 : 31
                guard let cookie = HTTPCookie.cookies(withResponseHeaderFields: headers, for: url).first(where: { $0.name == name }),
                      cookie.value.range(of: "^[A-Za-z0-9._~-]{1,512}$", options: .regularExpression) != nil,
                      cookie.path == "/", cookie.isSecure, cookie.isHTTPOnly, cookie.sameSitePolicy == .sameSiteStrict,
                      cookie.domain.lowercased() == url.host?.lowercased(),
                      let expires = cookie.expiresDate, expires > Date(), expires <= Date().addingTimeInterval(maxDays * 86400 + 60)
                else { throw Failure.invalidCookie }
                values[name] = Entry(value: cookie.value, expires: expires)
                if pair { values.removeValue(forKey: Self.child) }
                try write(values)
            } else if logout && (response.statusCode == 204 || response.statusCode == 401) {
                values.removeValue(forKey: Self.child); try write(values)
            } else if response.statusCode == 401 && !pair && !login {
                values.removeValue(forKey: role); try write(values)
            }
        }
    }
}
