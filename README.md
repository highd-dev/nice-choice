# Nice Choice website

Trang web của Nice Choice, app chọn hộ hai người trên một bãi cát. Trang tĩnh, không có bước build, chạy trên GitHub Pages từ nhánh `main`. Đây là dự án riêng: không có gì của app nằm ở đây, và app không chứa gì của trang này ngoài địa chỉ.

| Trang | Tiếng Anh | Tiếng Việt | Tiếng Nhật | Tiếng Hàn |
|---|---|---|---|---|
| Giới thiệu và hỗ trợ | `index.html` | `index-vi.html` | `index-ja.html` | `index-ko.html` |
| Quyền riêng tư | `privacy.html` | `privacy-vi.html` | `privacy-ja.html` | `privacy-ko.html` |

Phần hỗ trợ nằm trong trang giới thiệu, ở `#support`. Support URL cho App Store Connect, điền riêng cho từng ngôn ngữ:

- Tiếng Anh: https://highd-dev.github.io/nice-choice/#support
- Tiếng Việt: https://highd-dev.github.io/nice-choice/index-vi.html#support
- Tiếng Nhật: https://highd-dev.github.io/nice-choice/index-ja.html#support
- Tiếng Hàn: https://highd-dev.github.io/nice-choice/index-ko.html#support

**Không đổi tên repo và tên các trang quyền riêng tư.** Dòng “Quyền riêng tư” trong app mở thẳng tới đó, và những bản đã phát hành thì không sửa lại được. Privacy Policy URL cho App Store Connect: https://highd-dev.github.io/nice-choice/privacy.html

Xem thử trên máy:

```sh
python3 -m http.server 4181
```

- Thêm một ngôn ngữ: chép `index.html` và `privacy.html` thành `index-<mã>.html` và `privacy-<mã>.html` rồi viết lại bằng thứ tiếng ấy, đổi `lang`, `canonical` và chuyển `aria-current="page"` sang dòng của ngôn ngữ mới. Sau đó thêm vào **mọi** trang cùng loại một dòng `hreflang` ở đầu trang và một dòng trong danh sách ngôn ngữ (`<details class="lang">`). Nút chọn ngôn ngữ giữ nguyên kích thước, danh sách dài thì tự cuộn.
- Khi app thay đổi cách dùng dữ liệu (thêm thống kê, báo lỗi, mua trong app), sửa trang của mọi ngôn ngữ và ngày cập nhật **trước khi** phát hành bản đó, và sửa cả phần App Privacy trên App Store Connect.
- Hai ảnh đầu trang là hình của chính app: ban ngày cho nền sáng, chiều tối cho nền tối. Bản `-narrow` dành cho điện thoại.
- Câu chữ theo luật dùng từ trong `docs/PRODUCT.md` của app (không nói chuyện số mệnh, tiếng Nhật dùng ひも, tiếng Hàn dùng 줄 và 적다). Khi app đổi cách chơi, tên một mục hay thời gian đá đung đưa thì sửa cả phần hỗ trợ.
- Ảnh các bước (`write-`, `swing-`, `stays-`) là hình của app, xuất bằng `tools/bench/bench.sh still` với `SIZE=1206x2622` ở giây 5, 16 và 28 (tiếng Nhật 6,2, 16 và 30; tiếng Hàn 6,2, 16 và 30,5, vì chữ nhiều nét hơn), cắt lấy 2200 điểm ảnh phía trên rồi thu còn 640 × 1168. `finds.jpg` cắt từ góc dưới bên trái của ảnh tiếng Anh ở giây 5.
- Khi app lên App Store thì thêm liên kết tải vào bốn trang giới thiệu.
