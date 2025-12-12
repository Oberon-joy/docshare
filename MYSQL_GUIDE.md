# 🚀 HƯỚNG DẪN CẬP NHẬT MYSQL DATABASE

## 📋 CÔNG CỤ VỪA THÊM

✅ **Package Installed:**
- `mysql2@^3.6.0` - Driver MySQL cho Node.js
- `sequelize@^6.35.0` - ORM để quản lý database

✅ **Files Created:**
- `config/database.js` - Cấu hình kết nối MySQL
- `config/seedDb.js` - Khởi tạo database + sample data
- `models/User.js` - Model người dùng (users)
- `models/Document.js` - Model tài liệu (documents)
- `models/Bookmark.js` - Model bookmark (bookmarks)
- `server-mysql.js` - Server mới với MySQL integration
- `.env` - Cấu hình môi trường
- `config/DB_SETUP.md` - Hướng dẫn chi tiết

---

## 🔧 CẬP NHẬT CẤU HÌNH MySQL

### **Bước 1: Cài MySQL**

**Windows - XAMPP (Dễ nhất):**
```bash
# 1. Tải XAMPP: https://www.apachefriends.org/
# 2. Chạy XAMPP Control Panel
# 3. Click "Start" nút MySQL
# 4. Mở http://localhost/phpmyadmin/
```

**Windows - MySQL Server:**
```bash
# 1. Tải: https://dev.mysql.com/downloads/mysql/
# 2. Cài đặt (default: localhost:3306, root/no password)
# 3. MySQL sẽ auto-start
```

### **Bước 2: Kiểm tra MySQL đã chạy**

```bash
# Mở PowerShell và chạy:
mysql -h localhost -u root -p

# Nếu yêu cầu password, bỏ trống và nhấn Enter
# Kết quả: mysql>
```

---

## 🗄️ CẤPU TRÚC DATABASE

### **Database: `docshare_db`**

#### **Table 1: users**
```sql
id (UUID) - Primary Key
name - Tên người dùng
email - Email (unique)
password - Hash bcrypt
role - 'user' | 'admin'
avatar - URL ảnh đại diện
points - Điểm thành tích
tier - Bronze | Silver | Gold | Diamond
createdAt
updatedAt
```

#### **Table 2: documents**
```sql
id (UUID) - Primary Key
title - Tiêu đề tài liệu
description - Mô tả
category - Khoa/Bộ môn
subject - Môn học
tags - JSON array
fileUrl - Đường dẫn file
fileName - Tên file gốc
fileType - MIME type
fileSize - Dung lượng (bytes)
thumbnail - URL thumbnail
likes - Số lượt thích
downloads - Số lượt tải
views - Số lượt xem
userId - Foreign key → users.id
createdAt
updatedAt
```

#### **Table 3: bookmarks**
```sql
id (UUID) - Primary Key
userId - Foreign key → users.id
documentId - Foreign key → documents.id
createdAt
```

---

## 🚀 CHẠY VỚI MYSQL

### **Bước 1: Kiểm tra MySQL**

```bash
# Bạn cần MySQL chạy TRƯỚC khi start server
# Nếu dùng XAMPP: mở Control Panel, click Start MySQL
# Nếu dùng Service: Windows sẽ auto-start
```

### **Bước 2: Cập nhật package.json**

Thay đổi script `start` để sử dụng file mới:

```json
{
  "scripts": {
    "start": "node server-mysql.js",
    "start-old": "node server.js",
    "dev": "nodemon server-mysql.js"
  }
}
```

### **Bước 3: Kiểm tra .env**

Mở `e:\DUAN1\.env` và xác nhận:

```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=3306
DB_NAME=docshare_db
DB_USER=root
DB_PASSWORD=root

JWT_SECRET=your_super_secret_key_change_in_production_12345
JWT_EXPIRY=7d
```

**Chỉnh sửa nếu cần:**
- Nếu MySQL password khác → sửa `DB_PASSWORD`
- Nếu MySQL chạy port khác → sửa `DB_PORT`
- Nếu MySQL user khác → sửa `DB_USER`

### **Bước 4: Chạy Server**

```bash
cd e:\DUAN1
npm start
```

**Output mong đợi:**
```
✅ Database connection successful
🔄 Syncing database...
✅ Database synced successfully
📝 Seeding sample data...
✅ Sample data seeded successfully
🚀 Server running at http://localhost:5000
📚 Open http://localhost:5000 in your browser
```

---

## 👤 TÀI KHOẢN MẪU

Sau khi server chạy, các tài khoản sau sẽ được tạo tự động:

### **User 1:**
```
Email: nguyenvana@example.com
Password: password123
Role: User
Tier: Silver
Points: 150
```

### **User 2:**
```
Email: tranthib@example.com
Password: password123
Role: User
Tier: Gold
Points: 250
```

### **Admin:**
```
Email: admin@docshare.com
Password: admin123456
Role: Admin
Tier: Diamond
Points: 1000
```

---

## 🧪 KIỂM TRA DATABASE

### **Cách 1: MySQL Workbench**
```
1. Mở MySQL Workbench
2. Kết nối localhost:3306 (root/root)
3. Chọn schema `docshare_db`
4. Browse tables
```

### **Cách 2: PHPMyAdmin (XAMPP)**
```
1. Mở http://localhost/phpmyadmin/
2. Login (username: root, password: trống)
3. Chọn database `docshare_db`
```

### **Cách 3: MySQL CLI**
```bash
mysql -h localhost -u root -proot docshare_db

# Xem các table
SHOW TABLES;

# Xem users
SELECT * FROM users;

# Xem documents
SELECT id, title, category, userId FROM documents;

# Xem bookmarks
SELECT * FROM bookmarks;
```

---

## 🔄 MIGRATION VỚI DỮ LIỆU CŨ

Nếu bạn muốn import dữ liệu từ `data/movies.json`:

```javascript
// File: scripts/importMovies.js
const sequelize = require('../config/database');
const Document = require('../models/Document');
const fs = require('fs');

async function importMovies() {
  try {
    const data = JSON.parse(fs.readFileSync('./data/movies.json', 'utf8'));
    
    for (const movie of data.movies) {
      await Document.create({
        title: movie.title,
        description: movie.description,
        category: 'Phim',
        // ... mapping fields
      });
    }
    console.log('✅ Import successful');
  } catch (error) {
    console.error('❌ Import failed:', error);
  }
}

importMovies();
```

**Chạy:**
```bash
node scripts/importMovies.js
```

---

## ⚠️ TROUBLESHOOTING

### **Error: "connect ECONNREFUSED 127.0.0.1:3306"**
```
❌ MySQL không chạy
✅ Giải pháp:
   - Mở XAMPP Control Panel
   - Click Start cho MySQL
   - Chờ 5 giây
   - Chạy npm start lại
```

### **Error: "ER_ACCESS_DENIED_FOR_USER"**
```
❌ Username/password sai
✅ Giải pháp:
   - Kiểm tra MySQL password
   - Sửa .env: DB_PASSWORD=your_password
   - Restart server
```

### **Error: "ER_UNKNOWN_COLLATION"**
```
❌ MySQL version cũ hoặc encoding sai
✅ Giải pháp:
   - Cập nhật MySQL lên version mới nhất
   - Hoặc sửa config/database.js thêm:
     collate: 'utf8_general_ci'
```

### **Dữ liệu mẫu không được tạo**
```
❌ Database đã có dữ liệu cũ
✅ Giải pháp:
   - Xóa database cũ: DROP DATABASE docshare_db;
   - Restart server → sẽ tạo mới
```

---

## 📊 SO SÁNH: In-Memory vs MySQL

| Tính Năng | In-Memory | MySQL |
|-----------|-----------|-------|
| **Tốc độ** | ⚡⚡⚡ Nhanh | ⚡⚡ Trung bình |
| **Dữ liệu Lưu trữ** | ❌ Mất khi restart | ✅ Lưu vĩnh viễn |
| **Scale** | ❌ RAM bị giới hạn | ✅ Có thể scale |
| **Multi-user** | ❌ Xung đột data | ✅ Quản lý tốt |
| **Security** | ❌ Password rõ | ✅ Hash bcrypt |
| **Production** | ❌ Không dùng được | ✅ Dùng được |

---

## ✅ CHECKLIST HOÀN THÀNH

- [ ] MySQL đã cài đặt
- [ ] MySQL đang chạy (kiểm tra localhost:3306)
- [ ] File `.env` đã cấu hình đúng
- [ ] Chạy `npm start` thành công
- [ ] Database `docshare_db` được tạo
- [ ] 3 tables (users, documents, bookmarks) được tạo
- [ ] 3 sample users được tạo
- [ ] 3 sample documents được tạo
- [ ] Login bằng test account thành công
- [ ] Upload tài liệu mới thành công
- [ ] Dữ liệu persists (không mất khi restart)

---

## 🎯 NEXT STEPS

1. **JWT Authentication** - Thêm JWT tokens thay vì currentUser
2. **Validation Middleware** - Validate input trước save
3. **Error Handling** - Thêm try-catch toàn bộ
4. **API Documentation** - Tạo Swagger docs
5. **Unit Tests** - Viết test cases
6. **Docker** - Containerize app + MySQL

---

**Status:** ✅ MySQL Integration Complete  
**Version:** 2.0.0  
**Date:** 2024-12-12
