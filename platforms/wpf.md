# Windows (WPF)
- Trong `App.xaml`, nạp `dist/wpf/Theme.Light.xaml` rồi `wpf/Controls.xaml`.
- Luôn dùng `{DynamicResource ...}` để đổi sáng/tối lúc đang chạy.
- Đổi theme: thay dictionary ở vị trí đầu bằng `Theme.Dark.xaml`.
- Font: Segoe UI Variable Text, dự phòng Segoe UI. Thân bài 14.
- Vùng bấm tối thiểu cao 32.
- Đủ bàn phím: Tab, Enter, Esc, phím tắt, viền focus nhìn thấy được.
- Điều hướng: sidebar, menu. Giữ thanh tiêu đề và nút cửa sổ của Windows.
- Đặt `AutomationProperties.Name` cho nút chỉ có icon.
- Không giả lập kính mờ. Không dùng font SF hay SF Symbols.
