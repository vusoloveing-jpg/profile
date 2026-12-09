# Hướng dẫn nhanh: Chỉnh sửa thông tin thành của riêng bạn

Toàn bộ dữ liệu hiển thị của website đã được tách ra thành file cấu hình riêng, có đánh dấu **`[THAY ĐỔI Ở ĐÂY]`** trong code:

## 1. Thay thông tin chính (Tên, Nhạc, Discord, Dự án, Terminal)
Mở file `js/config.js` và sửa lần lượt 8 mục đã đánh dấu:
1. **`brandName` / `watermark` / `statusPrefix`**: Tên Studio trên Menubar và dòng bản quyền góc dưới phải.
2. **`stickyNote`**: Tiêu đề và các dòng ghi chú màu vàng góc trái.
3. **`music`**: Đổi tên playlist, link `externalUrl`, và dán link playlist/bài hát SoundCloud của bạn vào `embedTargetUrl`.
4. **`profile`**:
   - Điền `discordUserId` (nếu `fetchLiveDiscord: true`, trang sẽ tự lấy tên & avatar từ Discord; nếu muốn dùng ảnh/tên tĩnh thì đặt `fetchLiveDiscord: false` và sửa `displayName`, `username`, `avatarUrl`).
   - Sửa `rpc` (hoạt động hiển thị), `skills` (danh sách kỹ năng) và `links` (Discord, Website, GitHub).
5. **`externalShortcut`**: Nút app ngoài Desktop & Dock (mặc định là `IOE Bot` -> đổi thành link/tên tool của bạn).
6. **`projects`**: Danh sách các thẻ dự án trong **Projects Explorer (Finder)**.
7. **`meshModal`**: Sơ đồ kiến trúc server khi bấm vào thẻ Infrastructure.
8. **`terminal`**: Tên user/host (`ducknovit@ducktay`) và thông tin lệnh `neofetch`, `whoami`.

## 2. Thay tiêu đề tab trình duyệt
Mở `index.html` dòng 7 (`<title>...</title>`) và sửa tên trang web của bạn.

## 3. Thay màu sắc chủ đạo / nền
Mở `css/style.css` phần `:root` (Light mode) và `html.dark` (Dark mode) ở đầu file để đổi các mã màu `--accent`, `--bg`, `--grid`, `--sticky-bg`.

## 4. Thay lời chúc & chữ bay 3D trong app Wishes 20/10
Mở `apps/peak/wishes.js` và sửa nội dung trong `window.WISHES_CONFIG`.
