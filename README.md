# Nice Choice website

Trang web của Nice Choice, app chọn hộ hai người trên một bãi cát. Trang tĩnh, không có bước build, chạy trên GitHub Pages từ nhánh `main`. Đây là dự án riêng: không có gì của app nằm ở đây, và app không chứa gì của trang này ngoài địa chỉ.

| Trang | Tiếng Anh | Tiếng Việt | Tiếng Nhật | Tiếng Hàn |
|---|---|---|---|---|
| Trang chủ | `index.html` | `index-vi.html` | `index-ja.html` | `index-ko.html` |
| Hỗ trợ | `support.html` | `support-vi.html` | `support-ja.html` | `support-ko.html` |
| Quyền riêng tư | `privacy.html` | `privacy-vi.html` | `privacy-ja.html` | `privacy-ko.html` |

Support URL cho App Store Connect, điền riêng cho từng ngôn ngữ:

- Tiếng Anh: https://highd-dev.github.io/nice-choice/support.html
- Tiếng Việt: https://highd-dev.github.io/nice-choice/support-vi.html
- Tiếng Nhật: https://highd-dev.github.io/nice-choice/support-ja.html
- Tiếng Hàn: https://highd-dev.github.io/nice-choice/support-ko.html

Địa chỉ cũ kết thúc bằng `#support` vẫn dùng được: trang chủ có một phần ngắn ở đó, gồm email và liên kết tới trang hỗ trợ.

## Khi app lên App Store

Trang chủ đang ghi “Sắp có trên App Store”. Hôm app lên, xoá chữ ` soon` ở dòng `<html … class="home soon">` của bốn trang `index*.html` là nút tải hiện ra. Nút đã trỏ sẵn tới https://apps.apple.com/app/id6851230227, nhớ bấm thử. Một lệnh cho cả bốn trang:

```sh
sed -i '' 's/class="home soon"/class="home"/' index*.html
```

## Sửa trang

**Không đổi tên repo và tên các trang quyền riêng tư.** Dòng “Quyền riêng tư” trong app mở thẳng tới đó, và những bản đã phát hành thì không sửa lại được. Privacy Policy URL cho App Store Connect: https://highd-dev.github.io/nice-choice/privacy.html

Xem thử trên máy:

```sh
python3 -m http.server 4181
```

- Thêm một ngôn ngữ: chép `index.html`, `support.html` và `privacy.html` thành `index-<mã>.html`, `support-<mã>.html` và `privacy-<mã>.html` rồi viết lại bằng thứ tiếng ấy, đổi `lang`, `canonical` và chuyển `aria-current="page"` sang dòng của ngôn ngữ mới. Sau đó thêm vào **mọi** trang cùng loại một dòng `hreflang` ở đầu trang và một dòng trong danh sách ngôn ngữ (`<details class="lang">`). Nút chọn ngôn ngữ giữ nguyên kích thước, danh sách dài thì tự cuộn.
- Khi app thay đổi cách dùng dữ liệu (thêm thống kê, báo lỗi, mua trong app), sửa trang của mọi ngôn ngữ và ngày cập nhật **trước khi** phát hành bản đó, và sửa cả phần App Privacy trên App Store Connect.
- `styles.css` dùng cho mọi trang, `home.css` và `home.js` chỉ cho trang chủ. Màu nằm trong các biến ở đầu `styles.css`; nửa dưới trang chủ (`.dusk`) luôn là màu buổi tối.
- Muốn bỏ phần “Mỗi người một máy”: xoá cả khối `<section … id="phones">` trong bốn trang chủ, không chỗ nào khác phụ thuộc vào nó.
- Hai ảnh đầu trang là hình của chính app: ban ngày cho nền sáng, chiều tối cho nền tối. Bản `-narrow` dành cho điện thoại.
- Câu chữ theo luật dùng từ trong `docs/PRODUCT.md` của app (không nói chuyện số mệnh, tiếng Nhật dùng ひも, tiếng Hàn dùng 줄 và 적다). Khi app đổi cách chơi, tên một mục hay thời gian đá đung đưa thì sửa cả trang chủ và trang hỗ trợ.
- Ảnh các bước (`write-`, `swing-`, `stays-`) là hình của app, xuất bằng `tools/bench/bench.sh still` với `SIZE=1206x2622` ở giây 5, 16 và 28 (tiếng Nhật 6,2, 16 và 30; tiếng Hàn 6,2, 16 và 30,5, vì chữ nhiều nét hơn), cắt lấy 2200 điểm ảnh phía trên rồi thu còn 640 × 1168. `finds.jpg` cắt từ góc dưới bên trái của ảnh tiếng Anh ở giây 5.
- Phim ở đầu trang chủ (`films/<mã>-1.mp4` và `-2.mp4`) là hai lượt chơi có kết quả khác nhau, bấm “Thả lại” thì đổi phim. Quay bằng `tools/bench/bench.sh film`, HEVC, 640 × 1390, 30 hình một giây, không tiếng. Trình duyệt không phát được HEVC, hoặc người xem đã tắt chuyển động, thì thấy ảnh `film-<mã>.jpg`.
- Các hình còn lại của trang chủ cũng xuất từ app: `there-` và `here-` (hai máy, `PHONES=1`), `shores-` (`SHORES=1`), `past-` (`PAST=9`), `dusk-` và `dusk-wide-` (cuối một lượt), `card-` (hình hiện ra khi gửi liên kết qua tin nhắn).
