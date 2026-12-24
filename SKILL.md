---
name: apple-ui
description: Dùng khi tạo hoặc sửa bất kỳ màn hình, component, theme hay style nào trên WPF, Android hoặc iOS.
---

# Nguyên tắc chung (tinh thần Apple HIG)
- Nội dung là chính, giao diện lùi lại phía sau.
- Mỗi màn hình một hành động chính, một màu nhấn.
- Phân cấp bằng cỡ chữ và khoảng trắng trước, viền và bóng sau.
- Đủ trạng thái: loading, rỗng, lỗi, disabled, focus.
- Hỗ trợ sáng/tối, phóng to chữ, tương phản chữ thường >= 4.5:1.
- Đồng bộ nhận diện; điều hướng và control theo thói quen từng nền tảng.

# Cách làm
1. Xác định nền tảng, đọc `platforms/ios.md`, `platforms/android.md` hoặc `platforms/wpf.md`.
2. Nêu mục đích màn hình và hành động chính trước khi code.
3. Chỉ dùng giá trị trong `tokens.json` (qua theme đã sinh). Thiếu thì hỏi, không tự chế.
4. Không sửa tay file trong `dist/`. Sửa `tokens.json` rồi chạy `node scripts/build.mjs`.
5. Chạy app, chụp màn hình sáng và tối, hẹp và rộng, tự đối chiếu checklist.

# Checklist trước khi báo xong
- [ ] Không có màu, khoảng cách, bo góc viết cứng trong màn hình.
- [ ] Đủ trạng thái loading, rỗng, lỗi.
- [ ] Vùng bấm đạt mức tối thiểu của nền tảng.
- [ ] Chữ không bị cắt khi phóng to.
- [ ] Trình đọc màn hình đọc được mọi nút, kể cả nút chỉ có icon.
- [ ] Liệt kê chỗ còn lệch quy tắc.
