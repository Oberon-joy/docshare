# 📚 DocShare - Website Chia Sẻ Tài Liệu Học Tập

> Nền tảng hiện đại để chia sẻ, tìm kiếm và quản lý tài liệu học tập

---

## 🎯 Giới Thiệu Dự Án

**DocShare** là một website toàn diện giúp sinh viên:
- 📤 **Tải lên tài liệu** (PDF, DOCX, PPTX, XLSX, ZIP)
- 🔍 **Tìm kiếm tài liệu** theo khoa, môn học, tác giả
- 💾 **Quản lý hồ sơ cá nhân** với thống kê chi tiết
- 🏆 **Hệ thống gamification** với điểm, cấp bậc, huy hiệu
- 🛡️ **Bảng điều khiển admin** quản lý toàn hệ thống

### ✨ Điểm Nổi Bật

✅ **UI/UX Hiện Đại**
- Neo-brutalism + Minimal design
- Hiệu ứng mượt mà (animations, transitions)
- Responsive design (desktop, tablet, mobile)
- Bảng màu hài hòa (xanh dương, cyan, trắng)

✅ **Tính Năng Đầy Đủ**
- Đăng nhập/đăng ký người dùng
- Upload tài liệu với metadata
- Tìm kiếm real-time và bộ lọc nâng cao
- Lượt tải, lượt thích, bookmark
- Quản lý hồ sơ cá nhân
- Admin dashboard

✅ **Công Nghệ Hiện Đại**
- Backend: **Node.js + Express**
- Frontend: **HTML5 + CSS3 + Vanilla JavaScript**
- Lưu trữ: In-memory (dữ liệu mẫu)
- File upload: **Multer**

---

## 📁 Cấu Trúc Dự Án

```
DUAN1/
├── server.js                 # Server chính
├── package.json              # Dependencies
├── public/
│   ├── index.html           # Trang chủ
│   ├── login.html           # Đăng nhập
│   ├── register.html        # Đăng ký
│   ├── upload.html          # Tải lên
│   ├── profile.html         # Hồ sơ cá nhân
│   ├── admin.html           # Admin dashboard
│   ├── assets/
│   │   ├── css/
│   │   │   └── style.css    # CSS chính
│   │   └── js/
│   │       └── app.js       # JavaScript chính
│   └── img/                 # Hình ảnh
├── uploads/                 # Thư mục upload file
└── README.md                # Hướng dẫn
```

---

## 🚀 Hướng Dẫn Chạy

### 1️⃣ **Yêu Cầu Hệ Thống**
- Node.js >= 14.x
- NPM >= 6.x

### 2️⃣ **Cài Đặt & Chạy**

```bash
# 1. Vào thư mục dự án
cd e:\DUAN1

# 2. Cài đặt dependencies
npm install

# 3. Chạy server
npm start

# Output:
# 🚀 Server running at http://localhost:5000
```

### 3️⃣ **Mở Website**
- Trang chủ: **http://localhost:5000**
- Admin: **http://localhost:5000/admin.html**

---

## 📖 Hướng Dẫn Sử Dụng

### 🏠 **Trang Chủ**
1. Xem danh sách tài liệu nổi bật
2. Tìm kiếm theo tên
3. Lọc theo khoa, môn học
4. Sắp xếp theo mới nhất, phổ biến

### 📝 **Đăng Ký/Đăng Nhập**

Email tester:
```
Email: nguyenvana@example.com
Password: (bất kỳ)
```

### 📤 **Tải Lên Tài Liệu**
1. Nhấn **"📤 Upload"**
2. Kéo & thả file
3. Điền thông tin
4. Nhấn **"Tải Lên"**

### 👤 **Quản Lý Hồ Sơ**
Xem tài liệu đã tải, tải xuống, bookmark

---

## 🎨 Thiết Kế UI/UX

### Bảng Màu
- Primary: #3B82F6 (Blue)
- Accent: #0EA5E9 (Cyan)
- Background: #F5F7FA (Light)
- Text: #1E293B (Dark)

### Features
- Header sticky
- Responsive grid
- Smooth animations
- Dark hover states

---

## 💻 API Endpoints

```
GET    /api/documents           - Danh sách tài liệu
POST   /api/documents/upload    - Tải lên
POST   /api/auth/login          - Đăng nhập
POST   /api/auth/register       - Đăng ký
GET    /api/categories          - Danh sách khoa
```

---

## 🔧 Tùy Chỉnh & Mở Rộng

### Thêm Chức Năng
1. **Database**: Thay thế in-memory bằng MongoDB/PostgreSQL
2. **Auth**: Implement JWT tokens
3. **Cloud Storage**: Upload lên Cloudinary
4. **Email**: Thêm thông báo email
5. **Search**: Dùng Elasticsearch

---

## 🐛 Troubleshooting

| Vấn đề | Giải pháp |
|--------|---------|
| Port 5000 bị chiếm | Kill process hoặc đổi PORT |
| Module không tìm thấy | `npm install` lại |
| CORS error | Kiểm tra server.js có `cors()` |

---

## 📈 Roadmap

- [ ] Database integration
- [ ] JWT authentication
- [ ] Real-time notifications
- [ ] Advanced search
- [ ] Mobile app
- [ ] Dark mode

---

## 📝 License

MIT License - Sử dụng tự do cho mục đích học tập

---

**Được phát triển với ❤️ cho cộng đồng sinh viên**

Version: 1.0.0 | Last Updated: 2024-12-11
