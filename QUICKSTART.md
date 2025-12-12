# 🚀 QUICK START - Chạy MovieFlow Trong 5 Phút

## ⚡ Yêu Cầu Nhanh
- **Node.js** v14+ (https://nodejs.org)
- **MySQL Server** đang chạy
- **Visual Studio Code** (tuỳ chọn)

---

## 🎯 Bước 1: Cài Đặt Dependencies
Mở PowerShell hoặc Terminal, chạy:
```bash
cd e:\DUAN1
npm install
```

---

## 🎯 Bước 2: Cấu Hình Database

### Nếu MySQL chưa có password:
Sửa file `.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=movie_db
```

### Nếu MySQL có password:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=movie_db
```

---

## 🎯 Bước 3: Khởi Tạo Database
```bash
npm run db:init
```

Output sẽ hiển thị:
```
✓ Database initialized successfully!

Default Credentials:
Admin Email: admin@movieflow.com
Admin Password: admin123

Test User:
Email: user@test.com
Password: user123
```

---

## 🎯 Bước 4: Chạy Server
```bash
npm run dev
```

Output:
```
========================================
MovieFlow Server is running on port 5000
API: http://localhost:5000/api
Web: http://localhost:5000
========================================
```

---

## 🎯 Bước 5: Mở Trình Duyệt
Truy cập: **http://localhost:5000**

---

## 📝 Đăng Nhập
1. Click **Avatar icon** (top-right)
2. Click **Đăng nhập**
3. Nhập email & password:

**Admin (Quản lý phim):**
- Email: `admin@movieflow.com`
- Password: `admin123`

**User (Xem phim):**
- Email: `user@test.com`
- Password: `user123`

---

## 🔓 Truy Cập Admin Panel
1. Đăng nhập với admin account
2. Click **Avatar** → **Admin Panel** (cog icon)
3. Quản lý phim, thể loại, người dùng

---

## ⛔ Gặp Lỗi?

### ❌ "Cannot find module 'mysql2'"
```bash
npm install mysql2
```

### ❌ "Port 5000 already in use"
Sửa `.env`:
```env
PORT=5001
```

### ❌ "MySQL connection failed"
- Bắt đầu MySQL Service (Windows Services)
- Hoặc kiểm tra DB credentials trong `.env`

### ❌ "Database already exists"
Xóa database cũ:
```bash
npm run db:init
# Sẽ tự xóa và tạo lại
```

---

## 🎬 Chức Năng Chính

### 👨‍🦱 User (Người Xem)
- ✅ Đăng ký/Đăng nhập
- ✅ Xem danh sách phim
- ✅ Tìm kiếm phim realtime
- ✅ Xem phim với video player
- ✅ Lưu phim yêu thích
- ✅ Xem lịch sử
- ✅ Bình luận phim

### 👨‍💼 Admin (Quản Lý)
- ✅ Thêm/Sửa/Xóa phim
- ✅ Upload poster & backdrop
- ✅ Quản lý tập phim (series)
- ✅ Quản lý thể loại & quốc gia
- ✅ Quản lý tài khoản người dùng

---

## 📱 Giao Diện

**Dark Theme** - Netflix style
- **Màu chủ**: #0d0d0f (đen sâu)
- **Text**: #f5f5f5 (trắng)
- **Nút chính**: #e50914 (đỏ)
- **Responsive**: Desktop, Tablet, Mobile

---

## 🛠️ File Quan Trọng

| File | Mục đích |
|------|---------|
| `server.js` | Backend Express server |
| `public/index.html` | Frontend HTML |
| `public/assets/css/style.css` | CSS dark theme |
| `public/assets/js/app.js` | Frontend JavaScript |
| `src/config/initDb.js` | Database initialization |
| `.env` | Cấu hình môi trường |
| `README.md` | Hướng dẫn chi tiết |

---

## 📊 Dữ Liệu Mẫu

Sau khi `npm run db:init`, có sẵn:
- 10 phim mẫu (Avengers, Squid Game, Dark Knight...)
- 2 tài khoản test (admin + user)
- 10 thể loại phim
- Database khởi tạo hoàn chỉnh

---

## 🌐 API Endpoints (Cho Developer)

```bash
# Movies
GET  /api/movies              # Danh sách phim
GET  /api/movies/:id          # Chi tiết 1 phim
GET  /api/movies/search?q=... # Tìm kiếm

# Auth
POST /api/auth/register       # Đăng ký
POST /api/auth/login          # Đăng nhập

# Comments
GET  /api/comments/:movieId   # Lấy bình luận
POST /api/comments            # Gửi bình luận

# User (cần token)
GET  /api/favorites           # Danh sách yêu thích
POST /api/favorites           # Thêm yêu thích
GET  /api/history             # Lịch sử xem

# Admin (cần admin token)
GET    /api/admin/movies      # Danh sách phim
POST   /api/admin/movies      # Thêm phim
PUT    /api/admin/movies/:id  # Sửa phim
DELETE /api/admin/movies/:id  # Xóa phim
```

---

## 💾 Database

Tạo 8 bảng chính:
- `users` - Tài khoản
- `movies` - Danh sách phim
- `categories` - Thể loại
- `episodes` - Tập phim
- `comments` - Bình luận
- `favorites` - Phim yêu thích
- `history` - Lịch sử xem
- `movie_category` - Liên kết phim-thể loại

---

## 🎓 Học Thêm

### Frontend Stack
- HTML5 semantic
- CSS3 (Grid, Flexbox, Animation)
- Vanilla JavaScript (ES6+)
- LocalStorage API
- Fetch API

### Backend Stack
- Node.js runtime
- Express.js framework
- MySQL2 driver
- JWT authentication
- bcryptjs password hashing

---

## 📞 Hỗ Trợ

1. **Xem log server** - Cửa sổ terminal hiển thị lỗi
2. **Mở DevTools** - F12 → Console tab
3. **Kiểm tra .env** - Đảm bảo cấu hình đúng
4. **Xem README.md** - Chi tiết đầy đủ

---

## ✅ Kiểm Tra Xong?

- ✅ npm install thành công
- ✅ npm run db:init thành công
- ✅ npm run dev hiển thị "running on port 5000"
- ✅ http://localhost:5000 mở được
- ✅ Admin account hoạt động
- ✅ Có thể xem phim mẫu

**Hoàn tất! Bắt đầu sử dụng MovieFlow! 🎬**

---

Để chi tiết đầy đủ, xem **README.md**
