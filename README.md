# Nice Choice website

Trang web của Nice Choice, app chọn hộ hai người trên một bãi cát, chạy trên iPhone, iPad và Mac. Trang tĩnh, không có bước build, chạy trên GitHub Pages từ nhánh `main`. Đây là dự án riêng: không có gì của app nằm ở đây, và app không chứa gì của trang này ngoài địa chỉ.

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

## Nút tải

Mỗi trang chủ có hai nút tải, ở đầu và cuối trang, đều trỏ tới https://apps.apple.com/us/app/nice-choice-decide-for-us/id6851230227. Trước ngày app phát hành thì địa chỉ này báo không tìm thấy; hôm app lên, nhớ bấm thử.

Nút đầu trang là huy hiệu chính thức của Apple (`images/badge-<mã>.svg`), lấy từ https://toolbox.marketingtools.apple.com. Theo [quy định của Apple](https://developer.apple.com/app-store/marketing/guidelines/): không sửa hình, cao ít nhất 40px, chừa trống quanh nó một phần tư chiều cao, mỗi trang chỉ một huy hiệu, không tự ghép logo Apple hay App Store vào nút khác, và có dòng ghi nhãn hiệu của Apple ở cuối trang. Vì vậy nút cuối trang chỉ có chữ.

## Sửa trang

**Không đổi tên repo và tên các trang quyền riêng tư.** Dòng “Quyền riêng tư” trong app mở thẳng tới đó, và những bản đã phát hành thì không sửa lại được. Privacy Policy URL cho App Store Connect: https://highd-dev.github.io/nice-choice/privacy.html

Xem thử trên máy:

```sh
python3 -m http.server 4181
```

- Thêm một ngôn ngữ: chép `index.html`, `support.html` và `privacy.html` thành `index-<mã>.html`, `support-<mã>.html` và `privacy-<mã>.html` rồi viết lại bằng thứ tiếng ấy, đổi `lang`, `canonical` và chuyển `aria-current="page"` sang dòng của ngôn ngữ mới. Sau đó thêm vào **mọi** trang cùng loại một dòng `hreflang` ở đầu trang và một dòng trong danh sách ngôn ngữ (`<details class="lang">`). Nút chọn ngôn ngữ giữ nguyên kích thước, danh sách dài thì tự cuộn.
- Khi app thay đổi cách dùng dữ liệu (thêm thống kê, báo lỗi, mua trong app), sửa trang của mọi ngôn ngữ và ngày cập nhật **trước khi** phát hành bản đó, và sửa cả phần App Privacy trên App Store Connect.
- Lọ cát, món duy nhất để mua trong app, có ở trang quyền riêng tư và trang hỗ trợ. Không ghi giá: mỗi nước một giá, và app đã hiện giá. Thêm bãi vào lọ thì sửa số ba và tên các bãi ở hai trang ấy. Câu về hoàn tiền ở trang hỗ trợ nêu tên gói mua đúng như trên App Store Connect: đổi tên ở đó thì sửa cả câu này.
- `styles.css` dùng cho mọi trang, `home.css` và `home.js` chỉ cho trang chủ. Màu nằm trong các biến ở đầu `styles.css`; nửa dưới trang chủ (`.dusk`) luôn là màu buổi tối.
- Bản iOS, iPadOS và macOS thấp nhất nằm ở dòng `class="runs"` của bốn trang chủ (hiện là iOS 26.2, iPadOS 26.2, macOS 26 trên chip Apple). App đổi mức thì sửa ở đó.
- Tên nút và tên menu lấy nguyên văn từ app: `NiceChoice/Localizable.xcstrings`, và `NiceChoice/Mac/Mac.xcstrings` cho bản Mac. App đổi tên thì sửa cả trang hỗ trợ và trang quyền riêng tư.
- Bản Mac không có “Mỗi người một bên” và không có Rung. Chưa viết gì về màn hình cảm ứng của Mac, vì chưa ai thử trên máy thật.
- Muốn bỏ phần “Mỗi người một máy”: xoá cả khối `<section … id="phones">` trong bốn trang chủ, không chỗ nào khác phụ thuộc vào nó. Phần về Mac cũng vậy: `id="mac"`.
- Hai ảnh đầu trang là hình của chính app: ban ngày cho nền sáng, chiều tối cho nền tối. Bản `-narrow` dành cho điện thoại.
- Câu chữ theo luật dùng từ trong `docs/PRODUCT.md` của app (không nói chuyện số mệnh, tiếng Nhật dùng ひも, tiếng Hàn dùng 줄 và 적다). Khi app đổi cách chơi, tên một mục hay thời gian đá đung đưa thì sửa cả trang chủ và trang hỗ trợ.
- Ảnh các bước (`write-`, `swing-`, `stays-`) là hình của app, xuất bằng `tools/bench/bench.sh still` với `SIZE=1206x2622` ở giây 5, 16 và 28 (tiếng Nhật 6,2, 16 và 30; tiếng Hàn 6,2, 16 và 30,5, vì chữ nhiều nét hơn), cắt lấy 2200 điểm ảnh phía trên rồi thu còn 640 × 1168. `finds.jpg` cắt từ góc dưới bên trái của ảnh tiếng Anh ở giây 5.
- Hình của bản Mac (`mac-`) là lúc app dạy hai phím Shift, ở giây 10,8, thu còn 1440 × 930. Ba nút của cửa sổ do `home.css` vẽ thêm. Lệnh chạy trong thư mục của app, `BENCH` là một thư mục tạm, còn thư mục nhận hình phải có sẵn:

  ```sh
  mkdir -p /tmp/mac-vi
  MAC=1 BENCH=/tmp/bench-mac SIZE=1920x1240 SCALE=2 WAY=open TYPE="1,type,xem phim;2.8,end;3.2,type,chơi cờ;5.6,end" tools/bench/bench.sh still /tmp/mac-vi 10.8 -AppleLanguages '(vi)' -sandHintDone YES -sandTwo 0 -sandUpNamed 4
  ```

  Tiếng Anh gõ `movie` và `board games`, tiếng Nhật `ドラマ` và `ボードゲーム`, tiếng Hàn `영화` và `보드게임`. Hai thứ tiếng sau dùng `put` thay cho `type`.
- Icon: `images/icon.png` là `icon256.png` trong `NiceChoice/Mac/Mac.xcassets/AppIconMac.appiconset`, còn `apple-touch-icon.png` thu từ `AppIcon.png` trong `NiceChoice/Assets.xcassets/AppIcon.appiconset` còn 180 × 180. App đổi icon thì thay cả hai. Các hình `card-` không có icon.
- Phim ở đầu trang chủ (`films/<mã>-1.mp4` và `-2.mp4`) là hai lượt chơi có kết quả khác nhau, bấm “Thả lại” thì đổi phim. Quay bằng `tools/bench/bench.sh film`, HEVC, 640 × 1390, 30 hình một giây, không tiếng. Trình duyệt không phát được HEVC, hoặc người xem đã tắt chuyển động, thì thấy ảnh `film-<mã>.jpg`.
- Các hình còn lại của trang chủ cũng xuất từ app: `there-` và `here-` (hai máy, `PHONES=1`), `shores-` (`SHORES=1`), `past-` (`PAST=9`), `dusk-` và `dusk-wide-` (cuối một lượt), `card-` (hình hiện ra khi gửi liên kết qua tin nhắn).
