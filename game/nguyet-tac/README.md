# Nguyệt Tạc

Game thẻ bài roguelike đen trắng phong cách pixel. Toàn bộ game nằm trong `index.html`; thư mục này đóng gói nó thành app iOS bằng Capacitor.

## Cấu trúc

| Đường dẫn | Vai trò |
|---|---|
| `index.html` | Mã nguồn game (sửa ở đây) |
| `fonts/`, `fonts.css` | Phông VT323 đi kèm để app chạy không cần mạng |
| `build.mjs` | Tạo `www/` từ `index.html`, thay phông Google Fonts bằng phông đi kèm |
| `capacitor.config.json` | Cấu hình Capacitor (mã định danh app, tên, màu nền) |
| `ios/` | Dự án Xcode do Capacitor sinh ra |

## Chạy trên iPhone

Cần máy Mac có Xcode 16 trở lên và Node 20 trở lên.

```bash
npm install
```

```bash
npm run ios
```

Lệnh thứ hai tạo `www/`, chép vào dự án iOS rồi mở Xcode. Trong Xcode:

1. Chọn target **App**, thẻ **Signing & Capabilities**, chọn Team là tài khoản Apple của bạn.
2. Đổi **Bundle Identifier** từ `com.nguyettac.game` sang mã của riêng bạn. Nếu đổi, sửa luôn `appId` trong `capacitor.config.json` cho khớp.
3. Cắm iPhone, chọn máy ở thanh trên cùng rồi bấm Run.

Xcode tự tải các gói Capacitor qua Swift Package Manager ở lần mở đầu, không cần CocoaPods.

## Sau khi sửa game

```bash
npm run sync
```

Rồi bấm Run lại trong Xcode.

## Ghi chú

- App khóa hướng dọc, ẩn thanh trạng thái, hỗ trợ iOS 15 trở lên.
- Trong app, game rung phản hồi khi đánh bài, trúng đòn và hạ gục (tắt cùng nút Âm).
- Tiến trình lưu bằng `localStorage` của app; xóa app là mất.
- Biểu tượng và màn hình chờ nằm trong `ios/App/App/Assets.xcassets/`.
