// Sinh theme WPF, Android, iOS từ tokens.json. Chạy: node scripts/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const t = JSON.parse(readFileSync(join(root, 'tokens.json'), 'utf8'));
const cap = s => s[0].toUpperCase() + s.slice(1);
const val = group => Object.entries(group).map(([k, v]) => [k, v.$value]);
const num = v => parseFloat(v);
const hex = v => v.slice(1).toUpperCase();
const note = 'File sinh tự động từ tokens.json, không sửa tay.';

function write(path, text) {
  const full = join(root, 'dist', path);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, text);
  console.log('dist/' + path);
}

// WPF
for (const mode of ['light', 'dark']) {
  const lines = [
    ...val(t.color[mode]).map(([k, v]) => `  <SolidColorBrush x:Key="${cap(k)}Brush" Color="${v}"/>`),
    ...val(t.space).map(([k, v]) => `  <Thickness x:Key="Space${cap(k)}">${num(v)}</Thickness>`),
    ...val(t.radius).map(([k, v]) => `  <CornerRadius x:Key="Radius${cap(k)}">${num(v)}</CornerRadius>`),
  ];
  write(`wpf/Theme.${cap(mode)}.xaml`,
`<!-- ${note} -->
<ResourceDictionary xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
                    xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml">
${lines.join('\n')}
</ResourceDictionary>
`);
}

// Android
const kt = mode => val(t.color[mode])
  .map(([k, v]) => `    val ${k} = Color(0xFF${hex(v)})`).join('\n');
const dp = [
  ...val(t.space).map(([k, v]) => `    val space${cap(k)} = ${num(v)}.dp`),
  ...val(t.radius).map(([k, v]) => `    val radius${cap(k)} = ${num(v)}.dp`),
].join('\n');
write('android/Theme.kt',
`// ${note}
package com.example.designsystem

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

object LightColors {
${kt('light')}
}

object DarkColors {
${kt('dark')}
}

object Dimens {
${dp}
}
`);

// iOS
const rgb = v => [0, 2, 4]
  .map(i => (parseInt(hex(v).slice(i, i + 2), 16) / 255).toFixed(4));
const ui = v => { const [r, g, b] = rgb(v); return `UIColor(red: ${r}, green: ${g}, blue: ${b}, alpha: 1)`; };
const swift = [
  ...val(t.color.light).map(([k, v]) =>
    `    static let ${k} = dynamic(\n        light: ${ui(v)},\n        dark: ${ui(t.color.dark[k].$value)})`),
  ...val(t.space).map(([k, v]) => `    static let space${cap(k)}: CGFloat = ${num(v)}`),
  ...val(t.radius).map(([k, v]) => `    static let radius${cap(k)}: CGFloat = ${num(v)}`),
].join('\n');
write('ios/Theme.swift',
`// ${note}
import SwiftUI
import UIKit

enum Theme {
${swift}

    private static func dynamic(light: UIColor, dark: UIColor) -> Color {
        Color(UIColor { $0.userInterfaceStyle == .dark ? dark : light })
    }
}
`);
