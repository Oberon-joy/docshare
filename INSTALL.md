# 🎉 MOVIEFLOW - HƯỚNG DẪN HOÀN TOÀN

Một website xem phim hoàn chỉnh, sẵn sàng chạy ngay!

---

## ⚡ Bắt Đầu Ngay (5 Phút)

### 1️⃣ Cài Dependencies
```bash
cd e:\DUAN1
npm install
```

### 2️⃣ Khởi Tạo Database
```bash
npm run db:init
```

### 3️⃣ Chạy Server
```bash
npm run dev
```

### 4️⃣ Mở Trình Duyệt
```
http://localhost:5000
```

**Xong!** ✅ Ứng dụng đã sẵn sàng!

---

## 📚 Tài Liệu

### Cho Người Bắt Đầu
- **QUICKSTART.md** - Setup nhanh 5 phút
- **README.md** - Hướng dẫn chi tiết
- **FEATURES.md** - Cách sử dụng tính năng

### Cho Developer
- **STRUCTURE.md** - Cấu trúc dự án
- **DEPLOYMENT.md** - Deploy lên production
- Mã nguồn có comment đầy đủ

---

## 🎬 Tính Năng Chính

✅ **Người Dùng**
- Đăng ký/Đăng nhập
- Xem phim với video player
- Tìm kiếm realtime
- Lưu yêu thích & lịch sử
- Bình luận phim

✅ **Admin**
- Quản lý phim (CRUD)
- Upload poster/backdrop
- Quản lý thể loại & quốc gia
- Quản lý người dùng
- Admin dashboard

✅ **Giao Diện**
- Dark theme Netflix-style
- Responsive (mobile/tablet/desktop)
- Animation mượt
- Lazy load tối ưu

---

## 🔑 Tài Khoản Mặc Định

### Admin (Quản Lý)
```
Email: admin@movieflow.com
Password: admin123
```

### User (Xem Phim)
```
Email: user@test.com
Password: user123
```

---

## 📁 File Quan Trọng

| File | Mục đích |
|------|---------|
| `server.js` | Backend Express |
| `public/index.html` | Frontend HTML |
| `public/assets/css/style.css` | CSS dark theme |
| `public/assets/js/app.js` | Frontend JavaScript |
| `src/config/initDb.js` | Database setup |
| `.env` | Cấu hình |
| `package.json` | Dependencies |

---

## 🛠️ Stack Công Nghệ

```
Frontend:
- HTML5, CSS3, Vanilla JavaScript
- Responsive Design
- Fetch API, LocalStorage

Backend:
- Node.js + Express
- MySQL Database
- JWT Authentication
- RESTful API

DevOps:
- Docker & Docker Compose
- Nginx (reverse proxy)
- PM2 (process manager)
- Let's Encrypt SSL
```

---

## 🚀 Deployment

### Docker
```bash
docker-compose up -d
```

### VPS (Ubuntu)
```bash
npm install --production
npm run db:init
pm2 start ecosystem.config.js
# Setup nginx...
```

### Heroku
```bash
heroku create movieflow-app
git push heroku main
```

Chi tiết xem: **DEPLOYMENT.md**

---

## 🔒 Bảo Mật

- ✅ Password hashing (bcryptjs)
- ✅ JWT authentication
- ✅ Role-based access control
- ✅ CORS protection
- ✅ Input validation
- ✅ SSL/HTTPS ready

---

## 📊 Database

8 bảng chính:
```
users → Tài khoản
movies → Danh sách phim
categories → Thể loại
episodes → Tập phim
comments → Bình luận
favorites → Phim yêu thích
history → Lịch sử xem
movie_category → Liên kết phim-thể loại
```

10 phim mẫu sẵn có để test

---

## 🎨 Giao Diện

### Màu Sắc
- Background: `#0d0d0f`
- Text: `#f5f5f5`
- Accent Red: `#e50914`
- Accent Blue: `#0d6efd`

### Responsive
- Desktop (1400px+): Full features
- Tablet (768-1199px): Optimized layout
- Mobile (<768px): Touch-friendly

---

## ⚙️ Cấu Hình

Sửa file `.env`:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=movie_db

# Security
JWT_SECRET=change-me-in-production
JWT_EXPIRE=7d
```

---

## 📝 Lệnh Hữu Ích

```bash
# Development
npm run dev          # Run with auto-reload

# Production
npm start           # Run server

# Database
npm run db:init    # Initialize database

# Docker
docker-compose up     # Start all services
docker-compose down   # Stop services

# PM2
pm2 start ecosystem.config.js
pm2 monit
pm2 logs
```

---

## 🐛 Gặp Lỗi?

### npm install không thành công
```bash
# Clear cache
npm cache clean --force
npm install
```

### MySQL connection failed
```bash
# Start MySQL
# Windows: Services → MySQL start
# Linux: sudo service mysql start
```

### Port 5000 đã dùng
```env
# Sửa .env
PORT=5001
```

### Database error
```bash
# Xóa database cũ và tạo lại
npm run db:init
```

---

## 📈 Performance

**Frontend Optimization**:
- Lazy load images
- CSS grid layout
- Vanilla JS (no framework bloat)
- LocalStorage caching

**Backend Optimization**:
- MySQL connection pooling
- Database indexing
- Gzip compression
- Response caching

---

## 🌐 API Endpoints

### Public
```
GET  /api/movies              # Danh sách phim
GET  /api/movies/:id          # Chi tiết phim
GET  /api/movies/search       # Tìm kiếm
GET  /api/comments/:movieId   # Bình luận
```

### Protected (needs token)
```
POST /api/favorites           # Thêm yêu thích
GET  /api/history             # Lịch sử xem
```

### Admin (needs admin token)
```
GET    /api/admin/movies
POST   /api/admin/movies
PUT    /api/admin/movies/:id
DELETE /api/admin/movies/:id
```

---

## 🧪 Test Features

### User Features
1. [ ] Register account
2. [ ] Login/Logout
3. [ ] Browse movies
4. [ ] Search movies
5. [ ] Watch video
6. [ ] Add to favorites
7. [ ] View history
8. [ ] Leave comment

### Admin Features
1. [ ] Access admin panel
2. [ ] Add new movie
3. [ ] Edit movie
4. [ ] Delete movie
5. [ ] Manage categories
6. [ ] Manage users

### Responsive
1. [ ] Desktop view
2. [ ] Tablet view
3. [ ] Mobile view

---

## 📞 Support

**Xem tài liệu**:
- README.md - Chi tiết đầy đủ
- QUICKSTART.md - Bắt đầu nhanh
- FEATURES.md - Cách sử dụng
- STRUCTURE.md - Kiến trúc code
- DEPLOYMENT.md - Deploy production

**Check logs**:
- F12 → Console (frontend)
- Terminal output (backend)
- `.env` configuration

---

## 🎓 Học Tập

Dự án này dạy:
- ✅ Full-stack web development
- ✅ Authentication & Authorization
- ✅ Database design & SQL
- ✅ RESTful API design
- ✅ Responsive web design
- ✅ Modern JavaScript (ES6+)
- ✅ Backend optimization
- ✅ Frontend UX/UI

---

## 📋 Checklist Hoàn Thành

- [x] Cấu trúc dự án
- [x] Frontend HTML/CSS/JS
- [x] Backend API
- [x] Database schema
- [x] Authentication
- [x] Admin panel
- [x] Search & filter
- [x] Comments
- [x] Favorites & History
- [x] Responsive design
- [x] Dark theme
- [x] Sample data
- [x] Documentation
- [x] Docker support
- [x] Deployment guide

---

## 🎉 Bạn Đã Sẵn Sàng!

```
✅ Code hoàn chỉnh
✅ Database khởi tạo
✅ Tài liệu chi tiết
✅ Sample data có sẵn
✅ Deployment ready
```

**Hãy bắt đầu:**
```bash
npm run dev
# Open http://localhost:5000
```

---

## 🚀 Bước Tiếp Theo (Nâng Cao)

### Thêm Tính Năng
- [ ] Rating system
- [ ] Recommendation engine
- [ ] Social sharing
- [ ] Streaming quality options
- [ ] Subtitle support
- [ ] Mobile app (React Native)

### Optimize
- [ ] Add caching (Redis)
- [ ] CDN for images
- [ ] Database sharding
- [ ] Load balancer
- [ ] Microservices

### Mở Rộng
- [ ] Payment integration
- [ ] Subscription plans
- [ ] Multi-language
- [ ] Analytics dashboard
- [ ] Email notifications

---

## 📜 License

Dự án này dành cho mục đích học tập.

---

## 🙏 Cảm Ơn!

Cảm ơn bạn đã sử dụng **MovieFlow**!

Nếu thích, hãy:
- ⭐ Star repository
- 🐛 Report bugs
- 💡 Suggest features
- 📢 Share with friends

---

**Happy Coding! 🎬🍿**

```
  ╔═══════════════════════════════════╗
  ║   🎬 MOVIEFLOW - LET'S STREAM! 🎬  ║
  ╚═══════════════════════════════════╝
```

Bắt đầu: `npm run dev` → http://localhost:5000

Tài liệu: Xem README.md, QUICKSTART.md, FEATURES.md
