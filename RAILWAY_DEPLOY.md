# 🚀 RAILWAY DEPLOYMENT GUIDE

## ✅ STEP 1: Tạo Repository GitHub

### **1.1 Tạo tài khoản GitHub (nếu chưa có)**
- Truy cập: https://github.com
- Click "Sign up"
- Điền email, username, password
- Verify email

### **1.2 Tạo repository mới**
- Click avatar → "Your repositories"
- Click "New"
- Repository name: `docshare` (hoặc tên khác)
- Description: "DocShare - Document Sharing Platform"
- Chọn "Public" (để Railway dễ access)
- Click "Create repository"

---

## ✅ STEP 2: Push Code lên GitHub

### **2.1 Mở Terminal PowerShell tại e:\DUAN1**

```bash
cd e:\DUAN1
```

### **2.2 Khởi tạo Git**

```bash
git init
git add .
git commit -m "Initial commit: DocShare with MySQL"
```

### **2.3 Thêm Remote Repository**

```bash
# Thay YOUR_USERNAME bằng username GitHub của bạn
git remote add origin https://github.com/YOUR_USERNAME/docshare.git
git branch -M main
git push -u origin main
```

**Nếu được hỏi username/password:**
- Username: GitHub username
- Password: Personal Access Token (tạo tại: github.com/settings/tokens)

### **2.4 Kiểm tra**
- Mở: https://github.com/YOUR_USERNAME/docshare
- Code phải có ở đó ✅

---

## ✅ STEP 3: Tạo MySQL Database trên Railway

### **3.1 Truy cập Railway**
- Mở: https://railway.app
- Click "Login" → "GitHub" → "Authorize"

### **3.2 Tạo Project**
- Click "New Project"
- Chọn "Add a Service"
- Chọn "MySQL"
- Chọn "Create"

### **3.3 Cấu hình Database**
Railway sẽ tự tạo:
- Database name: `railway`
- Username: `root`
- Password: **Auto-generated**
- Host: `<region>.railway.internal` hoặc IP

### **3.4 Lấy Connection String**
- Mở tab "MySQL"
- Copy "MYSQL_URL" hoặc "CONNECTION_STRING"
- Lưu lại (dùng sau)

---

## ✅ STEP 4: Deploy App trên Railway

### **4.1 Tạo Project Node.js**
- Quay lại Railway Dashboard
- Click "New Project"
- Chọn "Deploy from GitHub repo"
- Click "Search for a repository"
- Chọn repository `docshare` của bạn
- Click "Deploy"

### **4.2 Cấu hình Environment Variables**
Railway sẽ yêu cầu cấu hình:

**Variables cần thêm:**

```env
PORT=3000
NODE_ENV=production

# Database - Dùng MySQL vừa tạo
DB_HOST=<region>.railway.internal
DB_PORT=3306
DB_NAME=railway
DB_USER=root
DB_PASSWORD=<password từ Railway>

# JWT
JWT_SECRET=your_super_secret_key_change_production
JWT_EXPIRY=7d
```

**Cách thêm:**
- Mở tab "Variables"
- Click "New Variable" cho mỗi biến
- Paste các giá trị trên

### **4.3 Deploy**
- Railway sẽ tự deploy
- Chờ ~2-3 phút
- Khi thấy status "Success" → Done! ✅

---

## ✅ STEP 5: Kiểm tra Website

### **5.1 Lấy URL**
- Railway Dashboard → Domain/URL
- Sẽ như: `https://docshare-production-xxxx.railway.app`

### **5.2 Truy cập Website**
- Mở URL trên
- Website phải load ✅

### **5.3 Kiểm tra Login**
```
Email: nguyenvana@example.com
Password: password123
```

### **5.4 Test Upload**
- Đăng nhập
- Tải lên tài liệu
- Kiểm tra nó lưu vào MySQL ✅

---

## 🆘 TROUBLESHOOTING

### **Error: "Cannot find module"**
```
Nguyên nhân: Dependencies chưa install
Giải pháp: Railway sẽ auto chạy "npm install"
Chờ log completion
```

### **Error: "Database connection failed"**
```
Nguyên nhân: DB credentials sai
Giải pháp:
1. Kiểm tra .env variables
2. Đảm bảo MySQL deployed thành công
3. Copy đúng connection string
4. Restart deployment
```

### **Error: "PORT 3000 in use"**
```
Giải pháp: Đổi PORT=5000 thành PORT=3000 trong .env
(Railway port default là 3000)
```

### **Website load lâu**
```
Giải pháp: Railway free tier có thể cold start
Chờ ~30 giây lần đầu tiên
```

---

## 📊 RAILWAY DASHBOARD

### **Các Tab Quan Trọng:**

| Tab | Chức Năng |
|-----|-----------|
| **Deployments** | Xem lịch deploy |
| **Logs** | Xem server logs (debug) |
| **Variables** | Quản lý .env variables |
| **Monitoring** | CPU, Memory, Network |
| **Domain** | Quản lý URL |
| **Settings** | Cấu hình project |

### **Xem Logs (Debug)**
```
Dashboard → Logs
Nếu có error → sẽ hiển thị ở đây
Copy error → Google để tìm solution
```

---

## 🔄 UPDATE CODE (Sau này)

Mỗi lần bạn update code:

```bash
cd e:\DUAN1

# Thay đổi code...

# Push lên GitHub
git add .
git commit -m "Update: [mô tả]"
git push origin main

# Railway sẽ tự deploy trong 2-3 phút
# Xem trạng thái tại Railway Dashboard
```

---

## ✅ CHECKLIST

```
Git & GitHub:
[✓] Tạo GitHub account
[✓] Tạo repository "docshare"
[✓] Push code lên GitHub
[✓] Code visible tại GitHub

Railway Setup:
[✓] Tạo Railway account (GitHub)
[✓] Tạo MySQL service
[✓] Copy connection string
[✓] Tạo Node.js app
[✓] Set environment variables
[✓] Deploy thành công

Testing:
[✓] Website load tại URL
[✓] Login hoạt động
[✓] Upload hoạt động
[✓] Data lưu vào MySQL
[✓] Restart → data vẫn ở
```

---

## 🎁 BONUS: Custom Domain (Tùy chọn)

Muốn có domain đẹp như `docshare.vn`?

1. Mua domain tại: Namecheap, GoDaddy, Azdigi, v.v.
2. Trỏ DNS đến Railway
3. Railway → Domain → Add custom domain
4. Website sẽ có URL đẹp! ✨

**Giá:** ~100k-300k/năm

---

## 📝 TỔNG KẾT

| Bước | Thời Gian |
|------|-----------|
| GitHub setup | 5 phút |
| Push code | 5 phút |
| MySQL Railway | 3 phút |
| Deploy app | 5 phút |
| Test | 5 phút |
| **Tổng** | **23 phút** ⚡ |

---

## 🌍 WEBSITE ĐÃ LIVE! 🎉

Sau khi làm xong:
- Website chạy 24/7 trên Railway ✅
- Database lưu vĩnh viễn ✅
- Free tier: 500 giờ/tháng (đủ!) ✅
- Auto-deploy từ GitHub ✅
- Chỉ cần `git push` là update ngay ✅

---

**Status:** 🚀 Ready to Deploy!  
**Difficulty:** Easy  
**Time:** 23 phút  
**Cost:** Free (Railway free tier)

---

**Bắt đầu ngay! ⬇️**

**Next Step:** [Go to GitHub](https://github.com) → Tạo repository
