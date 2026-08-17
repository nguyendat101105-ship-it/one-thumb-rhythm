# Hướng Dẫn Setup — Từ Số 0 Đến Game Chạy Được

Uyên chưa từng code bao giờ — không sao. File này hướng dẫn TỪNG BƯỚC MỘT, có ảnh chụp mô tả, có cách xử lý lỗi thường gặp. Đọc chậm, làm chậm. Toàn bộ setup mất khoảng **30–45 phút** cho lần đầu tiên.

## Bước 0 — Uyên cần chuẩn bị gì

- Một chiếc máy tính (Windows / Mac / Linux đều được)
- Một trình duyệt web hiện đại (Chrome, Firefox, Edge — bản mới)
- Kết nối internet ổn định
- Một địa chỉ email chưa dùng cho GitHub (Gmail cũng được)

Uyên **KHÔNG cần** cài đặt bất cứ phần mềm nào lên máy — mọi thứ chạy trên browser.

---

## Bước 1 — Tạo tài khoản GitHub (5 phút)

GitHub là "kho lưu trữ code" phổ biến nhất thế giới. Cũng chính là nơi chúng ta sẽ chạy Codespaces (VSCode trên browser).

1. Mở trình duyệt, vào: **https://github.com/signup**
2. Điền:
   - Email: dùng Gmail hoặc email cá nhân
   - Password: tạo password mạnh, LƯU LẠI vào 1 chỗ an toàn (ghi ra giấy hoặc password manager)
   - Username: chọn tên ngắn gọn, dễ nhớ (VD: `uyen-game-dev`). **LƯU LẠI**.
3. Xác nhận email (mở Gmail, nhấn link)
4. Chọn plan **Free** khi được hỏi
5. Bỏ qua các câu hỏi survey (chọn "Skip personalization")

Xong. Uyên đã có tài khoản GitHub.

---

## Bước 2 — Tạo Repository mới (3 phút)

"Repository" (repo) = 1 thư mục chứa toàn bộ code của 1 project.

1. Sau khi đăng nhập GitHub, click nút **"+"** ở góc phải trên → chọn **"New repository"**
2. Điền:
   - **Repository name**: `one-thumb-rhythm`
   - **Description** (tùy chọn): "My rhythm runner game for YouTube Playables"
   - Chọn **Private** (game của Uyên, không public)
   - **KHÔNG tick** ô "Add a README" (vì mình đã có README riêng rồi)
3. Click nút xanh **"Create repository"**

Uyên sẽ thấy 1 trang trắng có nhiều câu lệnh — **BỎ QUA**. Chúng ta sẽ upload code bằng cách khác đơn giản hơn.

---

## Bước 3 — Upload code vào repo (5 phút)

Mình đã gửi Uyên file **`one-thumb-rhythm.zip`** — đây là toàn bộ project.

1. **Giải nén** file zip trên máy tính Uyên. Uyên sẽ thấy 1 folder tên `one-thumb-rhythm` chứa nhiều file/folder con.

2. Quay lại trang repo GitHub vừa tạo, tìm dòng chữ **"uploading an existing file"** ở giữa trang, click vào.

3. Ở trang tiếp theo, **kéo thả** TẤT CẢ nội dung bên trong folder `one-thumb-rhythm` (KHÔNG kéo folder cha, chỉ kéo các file/folder bên trong) vào ô "Drag files here to add them...". Bao gồm:
   - `src/` (folder)
   - `public/` (folder)
   - `.gitignore`
   - `HUONG_DAN_SETUP.md`
   - `index.html`
   - `package.json`
   - `README.md`
   - `tsconfig.json`
   - `vite.config.ts`

4. **KHÔNG upload** `node_modules/` nếu Uyên đã lỡ chạy `npm install` (nặng vài trăm MB).

5. Kéo/thả xong, kéo xuống dưới, ở ô "Commit changes":
   - Message: `Initial commit`
   - Click nút xanh **"Commit changes"**

6. Chờ 10-30 giây upload xong. Uyên sẽ thấy danh sách file hiện ra trong repo.

---

## Bước 4 — Mở Codespaces (2 phút)

Đây là bước "phép màu" — VSCode chạy trong browser, có sẵn Node.js, không cần cài gì.

1. Trong trang repo GitHub, tìm nút xanh **"< > Code"** ở gần trên cùng, click vào
2. Chọn tab **"Codespaces"**
3. Click nút xanh **"Create codespace on main"**
4. Chờ **1–3 phút** — GitHub đang khởi động 1 máy Linux ảo cho Uyên
5. Khi xong, Uyên sẽ thấy **VSCode giao diện đầy đủ hiện ra trong browser**

Bây giờ Uyên đang "ngồi trong" 1 máy Linux có sẵn Node.js, git, mọi thứ. Không cần cài gì.

---

## Bước 5 — Cài dependencies (2 phút)

"Dependencies" = các thư viện code cần dùng (Phaser, Vite, TypeScript). Đã liệt kê trong `package.json`, mình chỉ cần install.

1. Trong VSCode Codespaces, mở **Terminal** bằng cách: nhấn phím `Ctrl + \`` (dấu backtick, gần phím Esc) hoặc menu **Terminal → New Terminal**

2. Terminal hiện ra ở dưới màn hình. Gõ chính xác lệnh sau (hoặc copy-paste):

   ```
   npm install
   ```

3. Nhấn **Enter**. Chờ **30–60 giây** — thấy chạy nhiều dòng chữ.

4. Khi thấy dòng cuối kiểu `added 14 packages...` là xong.

**Nếu bị lỗi**: Chụp màn hình gửi mình.

---

## Bước 6 — Chạy game (30 giây)

1. Trong Terminal, gõ:

   ```
   npm run dev
   ```

2. Nhấn Enter. Chờ 2-3 giây, thấy dòng chữ kiểu:
   ```
   VITE v5.x  ready in 500 ms
   ➜  Local:   http://localhost:5173/
   ```

3. VSCode sẽ hiện popup nhỏ ở góc phải dưới: **"Your application running on port 5173 is available"** → click nút **"Open in Browser"**

4. **Tab browser mới sẽ mở game của Uyên**. Uyên sẽ thấy:
   - Splash "LOADING..."
   - Chuyển sang menu với tiêu đề "ONE-THUMB RHYTHM RUNNER"
   - Nhân vật tím với 2 mắt cười, đang nhảy nhấp nhô
   - Chữ "TAP HOẶC ẤN SPACE"

5. **Ấn Space hoặc click chuột** → chuyển sang game

6. Trong game: **Ấn Space (hoặc tap trên mobile)** → nhân vật nhảy lên rồi rơi xuống. Điểm SCORE tăng mỗi lần nhảy.

**🎉 Chúc mừng! Uyên vừa chạy được game đầu tiên trong đời.**

---

## Bước 7 — Test trên điện thoại (tùy chọn, 3 phút)

Vì game của chúng ta portrait cho mobile, nên test trên điện thoại rất quan trọng.

1. Trong tab browser đang mở game, copy URL (VD: `https://xxx-5173.app.github.dev/`)
2. Mở URL đó trên điện thoại (cùng account GitHub) — game chạy được luôn.

Hoặc dùng Chrome DevTools mô phỏng mobile:
1. Nhấn `F12` trong browser mở game
2. Nhấn `Ctrl + Shift + M` để bật device toolbar
3. Chọn iPhone 12 Pro / Pixel 5 ở dropdown

---

## Cách dừng và mở lại

**Dừng game**:
- Trong Terminal (nơi hiện thị dev server), nhấn `Ctrl + C`
- Đóng tab browser

**Mở lại lần sau**:
1. Quay lại GitHub → repo → nút **"< > Code"** → tab **Codespaces**
2. Click vào codespace đã tạo (thường có tên ngẫu nhiên như "fantastic-fiesta")
3. Chờ nó khởi động, mở Terminal, gõ `npm run dev` lại

**Codespaces free**: 60 giờ/tháng. Uyên nên **tắt** codespace khi không dùng để tiết kiệm giờ:
- Trong VSCode Codespaces: menu **Codespaces (góc dưới trái) → Stop Current Codespace**

---

## Nếu gặp lỗi

**Cách báo lỗi cho mình hiệu quả** (giúp mình fix nhanh):

1. Chụp toàn màn hình (bao gồm Terminal và tab browser)
2. Nếu game bị crash: mở DevTools browser (`F12`), tab **Console**, chụp màn hình
3. Copy-paste đoạn text lỗi (nếu có) — không chụp ảnh chữ, copy text tốt hơn
4. Mô tả: mình đang làm gì thì bị lỗi

Càng chi tiết, mình càng fix nhanh.

---

## Roadmap tuần tới

Sau khi Uyên chạy được game "prototype" này và feedback cho mình:
- ✅ Tuần 1: setup + character nhảy (đang xong)
- ⏳ Tuần 2: mình sẽ code RhythmClock + spawn obstacle theo nhịp nhạc + load nhạc/asset thật từ Kenney/FreePD
- ⏳ Tuần 3: 6 bài nhạc + chart + menu chọn bài
- ⏳ Tuần 4: SDK Playables integration + build ZIP submit

Trong khi Uyên chờ, việc Uyên có thể làm song song:
1. **Tạo channel YouTube mới** để marketing (nếu chưa có)
2. **Suy nghĩ về tên game** (One-Thumb Rhythm Runner chỉ là code name, cần tên thương mại hay hơn)
3. **Xem 5 game hàng đầu trên YouTube Playables** hiện tại để hiểu đối thủ (vào youtube.com/playables)

Chúc Uyên vui vẻ với dòng code đầu tiên! 🚀
