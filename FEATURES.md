# 🎬 FEATURES & USAGE GUIDE - MovieFlow

Hướng dẫn chi tiết tất cả tính năng của ứng dụng

## 📑 Mục Lục
1. [Tính Năng Người Dùng](#tính-năng-người-dùng)
2. [Tính Năng Admin](#tính-năng-admin)
3. [Giao Diện & UX](#giao-diện--ux)
4. [API Reference](#api-reference)
5. [Troubleshooting](#troubleshooting)

---

## 👤 Tính Năng Người Dùng

### 🔐 Đăng Ký & Đăng Nhập

#### Đăng Ký Tài Khoản
1. Click **Avatar icon** (top-right)
2. Click **Đăng nhập**
3. Click **"Chưa có tài khoản? Đăng ký"**
4. Điền thông tin:
   - Tên đầy đủ
   - Email (phải hợp lệ)
   - Mật khẩu (tối thiểu 6 ký tự)
   - Xác nhận mật khẩu
5. Click **Đăng ký**

**Lưu ý**: 
- Email không được trùng
- Mật khẩu phải khớp
- Sau đăng ký, hãy đăng nhập

#### Đăng Nhập
1. Click **Avatar** → **Đăng nhập**
2. Nhập email & mật khẩu
3. Click **Đăng nhập**
4. Nếu thành công, avatar sẽ hiển thị tên bạn

#### Đăng Xuất
1. Click **Avatar**
2. Click **Đăng xuất**

---

### 🎬 Xem Phim

#### Tìm Phim
**Cách 1: Thanh tìm kiếm**
- Gõ tên phim vào search box
- Nhấn Enter hoặc click icon tìm kiếm
- Kết quả sẽ hiển thị realtime

**Cách 2: Browse danh sách**
- Trang chủ: Xem phim featured
- Click **Xem tất cả** để xem danh sách đầy đủ
- Filter theo năm, sắp xếp theo đánh giá

**Cách 3: Theo thể loại**
1. Click **Menu** → **Thể loại**
2. Chọn thể loại cần xem
3. Browse phim của thể loại đó

**Cách 4: Theo quốc gia**
1. Click **Menu** → **Quốc gia**
2. Chọn quốc gia cần xem
3. Xem phim của quốc gia đó

**Cách 5: Trending**
1. Click **Menu** → **Trending**
2. Xem phim được xem nhiều nhất

#### Xem Video
1. Click vào poster hoặc tên phim
2. Trang xem phim sẽ mở
3. Video player sẽ hiển thị:
   - **Play/Pause**: Bắt đầu/tạm dừng
   - **Progress Bar**: Kéo để chuyển tới thời điểm khác
   - **Fullscreen**: Xem toàn màn hình
   - **Speed**: Điều chỉnh tốc độ (nếu có)

#### Phim Bộ
Nếu phim là **phim bộ**, bạn sẽ thấy:
- **Danh sách tập** (bên phải/dưới)
- Click tập để xem
- Tập hiện tại sẽ được highlight

**Lưu ý**: Tiến độ xem sẽ tự động lưu

---

### ❤️ Phim Yêu Thích

#### Thêm vào Yêu Thích
1. Khi xem phim, click **❤️ Thích**
2. Phim sẽ được lưu

#### Xem Danh Sách Yêu Thích
1. Click **Avatar** → **Phim yêu thích**
2. Xem tất cả phim bạn thích

#### Bỏ Thích
1. Ở danh sách yêu thích hoặc khi xem phim
2. Click **❤️ Thích** lần nữa để bỏ thích

---

### 📖 Lịch Sử Xem

#### Tự động Lưu
- Mỗi phim bạn xem sẽ được lưu tự động
- Tiến độ xem sẽ được ghi nhớ

#### Xem Lịch Sử
1. Click **Avatar** → **Lịch sử xem**
2. Xem danh sách phim đã xem
3. Click để tiếp tục xem từ điểm dừng

---

### 💬 Bình Luận

#### Gửi Bình Luận
1. Xem phim, kéo xuống phần **Bình luận**
2. Gõ bình luận vào input
3. Click **Gửi**
4. Bình luận sẽ hiển thị ngay

#### Xem Bình Luận
1. Kéo xuống trang xem phim
2. Xem bình luận của người khác
3. Bình luận mới nhất hiển thị trước

**Lưu ý**: Bình luận của bạn sẽ hiển thị tên của bạn

---

### 🎯 Phim Liên Quan

Dưới phần bình luận, bạn sẽ thấy:
- **Phim liên quan** cùng thể loại
- Click để xem phim khác

---

## 👨‍💼 Tính Năng Admin

### 📊 Truy Cập Admin Panel

1. Đăng nhập với **admin account**:
   - Email: `admin@movieflow.com`
   - Password: `admin123`

2. Click **Avatar** → **Admin Panel** (cog icon)

3. Giao diện admin sẽ mở

### 🎬 Quản Lý Phim

#### Xem Danh Sách Phim
- Tab **Quản lý phim** hiển thị tất cả phim
- Xem ID, tên, năm, thể loại, poster

#### Thêm Phim Mới
1. Click **Thêm phim mới**
2. Form sẽ mở, điền:
   - **Tên phim** (bắt buộc)
   - **Năm** phát hành
   - **Đánh giá IMDb** (0-10)
   - **Thể loại** (chọn nhiều)
   - **Quốc gia**
   - **Mô tả** (2-3 dòng)
   - **Poster URL** (link ảnh)
   - **Backdrop URL** (ảnh hero)
   - **Link video** (YouTube hoặc MP4)
   - **Loại phim**: Phim lẻ hoặc phim bộ
   - **Số tập** (nếu là phim bộ)
3. Click **Lưu**

**URL Video Examples**:
- YouTube: `https://www.youtube.com/embed/VIDEO_ID`
- MP4: `https://example.com/video.mp4`
- HLS: `https://example.com/playlist.m3u8`

#### Sửa Phim
1. Ở danh sách phim, click **Sửa**
2. Form sẽ mở với dữ liệu cũ
3. Thay đổi thông tin
4. Click **Lưu**

#### Xóa Phim
1. Ở danh sách phim, click **Xóa**
2. Xác nhận xóa
3. Phim sẽ bị xóa khỏi hệ thống

**Cảnh báo**: Xóa phim sẽ xóa luôn:
- Tập phim
- Bình luận
- Lịch sử xem
- Yêu thích

---

### 🏷️ Quản Lý Thể Loại

#### Tab: Thể Loại
1. Click tab **Thể loại**
2. Xem danh sách thể loại hiện tại

#### Thêm Thể Loại
1. Click **Thêm thể loại**
2. Nhập tên & mô tả
3. Click **Lưu**

#### Xóa Thể Loại
1. Click **Xóa**
2. Xác nhận

---

### 🌍 Quản Lý Quốc Gia

#### Tab: Quốc gia
1. Click tab **Quốc gia**
2. Xem danh sách quốc gia

#### Thêm Quốc Gia
1. Click **Thêm quốc gia**
2. Nhập tên quốc gia
3. Click **Lưu**

---

### 👥 Quản Lý Người Dùng

#### Tab: Người dùng
1. Click tab **Người dùng**
2. Xem danh sách tất cả users

#### Thông Tin Hiển Thị
- ID
- Tên đầy đủ
- Email
- Vai trò (user / admin)
- Ngày tạo

#### Cấp Quyền Admin
1. Chọn user
2. Sửa vai trò thành **admin**
3. Click **Lưu**

#### Xóa User
1. Click **Xóa**
2. Xác nhận
3. Tài khoản sẽ bị xóa

---

## 🎨 Giao Diện & UX

### 🌙 Dark Theme

**Màu sắc chính**:
- Background: `#0d0d0f` (đen sâu)
- Text: `#f5f5f5` (trắng sáng)
- Accent Red: `#e50914` (Netflix red)
- Accent Blue: `#0d6efd` (secondary)

### 📱 Responsive Design

#### Desktop (1400px+)
- Menu đầy đủ
- Sidebar admin rộng
- Grid: 6-8 cột phim
- Tất cả chức năng có sẵn

#### Tablet (768px - 1199px)
- Menu compact
- Sidebar admin hẹp
- Grid: 3-4 cột phim
- Tìm kiếm bình thường

#### Mobile (< 768px)
- Menu ẩn (click logo)
- Navigation: Horizontal scroll
- Grid: 2 cột phim
- Search: Dùng text input
- Admin: Navigation nằm ngang

### ✨ Hiệu Ứng & Animation

**Hover Effects**:
- Poster phóng to mềm
- Nút highlight khi hover
- Transition: 0.3s smooth

**Loading**:
- Skeleton animation
- Giữ chỗ cho nội dung

**Modal**:
- Slide up animation
- Backdrop fade-in
- Close button dễ tìm

---

## 🔌 API Reference

### Authentication

#### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "full_name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response: 201
{
  "message": "User registered successfully"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200
{
  "token": "eyJhbGc...",
  "user": {
    "id": 1,
    "full_name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Movies

#### Get All
```
GET /api/movies

Response: 200
[
  {
    "id": 1,
    "title": "Avengers",
    "year": 2019,
    "rating": 8.4,
    ...
  }
]
```

#### Get One
```
GET /api/movies/:id

Response: 200
{
  "id": 1,
  "title": "Avengers",
  ...
}
```

#### Search
```
GET /api/movies/search?q=avengers

Response: 200
[
  {
    "id": 1,
    "title": "Avengers: Endgame",
    ...
  }
]
```

### Comments

#### Get Comments
```
GET /api/comments/:movieId

Response: 200
[
  {
    "id": 1,
    "author": "User Name",
    "text": "Great movie!",
    "created_at": "2024-01-01T..."
  }
]
```

#### Post Comment
```
POST /api/comments
Content-Type: application/json

{
  "movie_id": 1,
  "text": "Excellent!",
  "author": "John Doe"
}

Response: 201
{
  "message": "Comment added"
}
```

### User Routes (Requires Token)

#### Get Favorites
```
GET /api/favorites
Authorization: Bearer TOKEN

Response: 200
[...]
```

#### Add Favorite
```
POST /api/favorites
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "movie_id": 1
}

Response: 201
```

#### Get History
```
GET /api/history
Authorization: Bearer TOKEN

Response: 200
[...]
```

### Admin Routes

#### Get All Movies
```
GET /api/admin/movies
Authorization: Bearer ADMIN_TOKEN

Response: 200
[...]
```

#### Create Movie
```
POST /api/admin/movies
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json

{
  "title": "New Movie",
  "year": 2024,
  ...
}

Response: 201
{
  "message": "Movie created successfully",
  "id": 11
}
```

---

## 🐛 Troubleshooting

### ❌ "Không thể đăng nhập"
- Kiểm tra email & password
- Email phải chính xác (case-sensitive)
- Xác nhận tài khoản đã được tạo

### ❌ "Phim không tải được"
- Kiểm tra URL poster/backdrop
- URL phải hợp lệ (http/https)
- Thử refresh trang (F5)

### ❌ "Video không phát"
- Kiểm tra video URL
- Thử URL YouTube: `https://www.youtube.com/embed/VIDEO_ID`
- Kiểm tra Firefox/Chrome dev tools

### ❌ "Bình luận không gửi được"
- Đảm bảo đã đăng nhập (nếu bắt buộc)
- Kiểm tra kết nối internet
- Xem F12 → Console tab

### ❌ "Admin Panel không mở"
- Kiểm tra user có role admin?
- Logout rồi login lại
- Kiểm tra browser console

### ❌ "Lỗi 500 từ server"
- Kiểm tra server logs
- Restart server: Ctrl+C rồi `npm run dev`
- Kiểm tra MySQL connection

---

## 💡 Tips & Tricks

### Performance
- Lazy load giúp tải nhanh hơn
- Clear browser cache: Ctrl+Shift+Delete
- Dùng Chrome DevTools → Lighthouse để kiểm tra

### Security
- Không share password
- Logout khi dùng PC chung
- Đổi password định kỳ (trong tương lai)

### User Experience
- Sử dụng dark theme cho mắt thoải mái
- Responsive design hoạt động trên mobile
- Realtime search giúp tìm nhanh hơn

---

## 📚 Tài Nguyên

- README.md - Chi tiết đầy đủ
- QUICKSTART.md - Setup nhanh
- API Documentation trên /api
- Developer Console (F12)

---

**Enjoy MovieFlow! 🎬🍿**
