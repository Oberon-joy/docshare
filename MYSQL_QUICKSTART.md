# ⚡ QUICK START - MYSQL SETUP (5 PHÚT)

## 1️⃣ CÀI MYSQL (2 phút)

### **XAMPP (Dễ nhất):**
```bash
# Tải từ: https://www.apachefriends.org/
# Chạy installer
# Mở XAMPP Control Panel
# Click "Start" MySQL
# Xong!
```

### **Hoặc MySQL Command (Nếu có sẵn):**
```bash
# Kiểm tra MySQL đã chạy
mysql -u root -p
# Bỏ trống password, nhấn Enter
# Nếu thành công → mysql> xuất hiện
# Exit: exit
```

---

## 2️⃣ KIỂM TRA .env (30 giây)

**File:** `e:\DUAN1\.env`

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=root        ← Sửa nếu cần
DB_NAME=docshare_db
```

---

## 3️⃣ RUN SERVER (1 phút)

```bash
cd e:\DUAN1
npm start
```

**Output:**
```
✅ Database connection successful
✅ Database synced successfully
✅ Sample data seeded successfully
🚀 Server running at http://localhost:5000
```

---

## 4️⃣ ĐĂNG NHẬP (30 giây)

Mở browser: **http://localhost:5000**

Nhấn "Đăng nhập" → Chọn test account:

```
Email: nguyenvana@example.com
Password: password123
```

✅ **Xong! Database MySQL đã hoạt động!**

---

## 📦 CẤU TRÚC DATABASE

```
docshare_db/
├── users (3 accounts)
│   └── nguyenvana@example.com
│   └── tranthib@example.com
│   └── admin@docshare.com
├── documents (3 sample files)
├── bookmarks
```

---

## ⚠️ NẾU BỊ LỖI

### **Error: "ECONNREFUSED"**
```bash
→ MySQL không chạy
→ Mở XAMPP, click Start MySQL
→ Chạy npm start lại
```

### **Error: "Access Denied"**
```bash
→ Password sai
→ Sửa .env: DB_PASSWORD=your_password
```

### **Error: "Unknown database"**
```bash
→ Bình thường - server sẽ tạo database
→ Chỉ cần restart server
```

---

## 📊 KIỂM TRA DỮ LIỆU

**PHPMyAdmin (XAMPP):**
```
1. Mở http://localhost/phpmyadmin/
2. Username: root, Password: trống
3. Chọn database: docshare_db
4. Xem 3 tables
```

---

**✅ Hoàn thành! Website đang chạy với MySQL 🎉**
