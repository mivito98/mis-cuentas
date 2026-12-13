import SwiftUI

@main
struct MisCuentasApp: App {
    var body: some Scene {
        WindowGroup {
            AppWebView()
                .ignoresSafeArea()
                .background(Color(red: 0.89, green: 0.945, blue: 0.91))
        }
    }
}
