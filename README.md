# Nice Choice website

Trang web của Nice Choice, app chọn hộ hai người trên một bãi cát. Trang tĩnh, không có bước build, chạy trên GitHub Pages từ nhánh `main`. Đây là dự án riêng: không có gì của app nằm ở đây, và app không chứa gì của trang này ngoài địa chỉ.

| Trang | Tiếng Anh | Tiếng Việt | Tiếng Nhật | Tiếng Hàn |
|---|---|---|---|---|
| Quyền riêng tư | `privacy.html` | `privacy-vi.html` | `privacy-ja.html` | `privacy-ko.html` |

`index.html` chỉ chuyển sang trang quyền riêng tư, cho tới khi có trang giới thiệu.

**Không đổi tên repo và tên bốn trang ấy.** Dòng “Quyền riêng tư” trong app mở thẳng tới đó, và những bản đã phát hành thì không sửa lại được. Privacy Policy URL cho App Store Connect: https://highd-dev.github.io/nice-choice/privacy.html

Xem thử trên máy:

```sh
python3 -m http.server 4181
```

- Thêm một ngôn ngữ: chép `privacy.html` thành `privacy-<mã>.html` rồi dịch, đổi `lang`, `canonical` và chuyển `aria-current="page"` sang dòng của ngôn ngữ mới. Sau đó thêm vào **mọi** trang một dòng `hreflang` ở đầu trang và một dòng trong danh sách ngôn ngữ (`<details class="lang">`). Nút chọn ngôn ngữ giữ nguyên kích thước, danh sách dài thì tự cuộn.
- Khi app thay đổi cách dùng dữ liệu (thêm thống kê, báo lỗi, mua trong app), sửa trang của mọi ngôn ngữ và ngày cập nhật **trước khi** phát hành bản đó, và sửa cả phần App Privacy trên App Store Connect.
- Hai ảnh đầu trang là hình của chính app: ban ngày cho nền sáng, chiều tối cho nền tối. Bản `-narrow` dành cho điện thoại.
