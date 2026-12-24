// File sinh tự động từ tokens.json, không sửa tay.
import SwiftUI
import UIKit

enum Theme {
    static let bg = dynamic(
        light: UIColor(red: 1.0000, green: 1.0000, blue: 1.0000, alpha: 1),
        dark: UIColor(red: 0.0000, green: 0.0000, blue: 0.0000, alpha: 1))
    static let surface = dynamic(
        light: UIColor(red: 0.9608, green: 0.9608, blue: 0.9686, alpha: 1),
        dark: UIColor(red: 0.1098, green: 0.1098, blue: 0.1176, alpha: 1))
    static let text = dynamic(
        light: UIColor(red: 0.1137, green: 0.1137, blue: 0.1216, alpha: 1),
        dark: UIColor(red: 0.9608, green: 0.9608, blue: 0.9686, alpha: 1))
    static let textMuted = dynamic(
        light: UIColor(red: 0.3725, green: 0.3882, blue: 0.4078, alpha: 1),
        dark: UIColor(red: 0.6314, green: 0.6314, blue: 0.6510, alpha: 1))
    static let border = dynamic(
        light: UIColor(red: 0.8235, green: 0.8235, blue: 0.8431, alpha: 1),
        dark: UIColor(red: 0.2275, green: 0.2275, blue: 0.2353, alpha: 1))
    static let accent = dynamic(
        light: UIColor(red: 0.0392, green: 0.4000, blue: 0.8392, alpha: 1),
        dark: UIColor(red: 0.3020, green: 0.6392, blue: 1.0000, alpha: 1))
    static let onAccent = dynamic(
        light: UIColor(red: 1.0000, green: 1.0000, blue: 1.0000, alpha: 1),
        dark: UIColor(red: 0.0000, green: 0.0000, blue: 0.0000, alpha: 1))
    static let danger = dynamic(
        light: UIColor(red: 0.7686, green: 0.1608, blue: 0.1098, alpha: 1),
        dark: UIColor(red: 1.0000, green: 0.4196, blue: 0.3765, alpha: 1))
    static let spaceS: CGFloat = 8
    static let spaceM: CGFloat = 16
    static let spaceL: CGFloat = 24
    static let radiusControl: CGFloat = 10
    static let radiusCard: CGFloat = 16

    private static func dynamic(light: UIColor, dark: UIColor) -> Color {
        Color(UIColor { $0.userInterfaceStyle == .dark ? dark : light })
    }
}
