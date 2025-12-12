# 🚀 RAILWAY DEPLOYMENT - COMPLETE GUIDE

## 📌 OVERVIEW

**Railway** là nền tảng hosting cloud cho Node.js + MySQL.

**Ưu điểm:**
- ✅ Miễn phí $5/tháng (đủ cho 1 app + 1 database)
- ✅ Deploy từ GitHub tự động
- ✅ MySQL, PostgreSQL, Redis built-in
- ✅ Environment variables quản lý dễ
- ✅ Auto-scaling
- ✅ Monitoring dashboard
- ✅ Logs real-time
- ✅ Custom domain support

**Nhược điểm:**
- ❌ Sau dùng hết $5 miễn phí → trả phí ($0.0011/giờ CPU)
- ❌ Có thể cold start (chờ 30s lần đầu)

---

## 🔧 SETUP RAILWAY - CHI TIẾT

### **PHẦN 1: GITHUB SETUP**

#### **1.1 Tạo GitHub Account**
```
1. https://github.com/signup
2. Điền: email, username, password
3. Verify email
4. Setup profile (tùy chọn)
```

#### **1.2 Tạo Repository**
```
1. Đăng nhập GitHub
2. Click avatar → Your repositories
3. Click "New" button
4. Điền:
   - Repository name: docshare
   - Description: DocShare - Document Sharing Platform
   - Public (QUAN TRỌNG!)
5. Click "Create repository"
```

#### **1.3 Push Code**

**Tại PowerShell (e:\DUAN1):**

```bash
# Kiểm tra Git đã cài
git --version

# Nếu chưa có, cài từ: https://git-scm.com

# Khởi tạo Git repo
git init

# Thêm tất cả files
git add .

# Commit
git commit -m "Initial commit: DocShare with MySQL"

# Thêm remote (thay YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/docshare.git

# Đặt branch mặc định
git branch -M main

# Push lên GitHub
git push -u origin main
```

**Nếu lần đầu tiên:**
- GitHub sẽ yêu cầu username/password
- Username: GitHub username
- Password: Personal Access Token (tạo tại github.com/settings/tokens)

**Để tạo Personal Access Token:**
```
1. GitHub → Settings → Developer settings → Personal access tokens
2. Click "Generate new token"
3. Name: Railway Deployment
4. Scopes: repo, workflow
5. Generate token
6. Copy token (dùng làm password)
```

#### **1.4 Kiểm tra**
```
1. Mở: https://github.com/YOUR_USERNAME/docshare
2. Phải thấy tất cả files từ e:\DUAN1
```

---

### **PHẦN 2: RAILWAY ACCOUNT**

#### **2.1 Đăng ký Railway**
```
1. https://railway.app
2. Click "Login" button
3. Chọn "Continue with GitHub"
4. "Authorize railwayapp"
5. Done!
```

---

### **PHẦN 3: MYSQL SETUP**

#### **3.1 Tạo MySQL Service**
```
1. Railway Dashboard
2. Click "New Project"
3. Chọn "Add service" (hoặc cấu dấu +)
4. Chọn "MySQL"
5. Chọn "Create" hoặc "Deploy"
6. Chờ MySQL khởi động (~1 phút)
```

#### **3.2 Lấy Connection Details**
```
Railway Dashboard → Chọn tab "MySQL"

Sẽ thấy các biến:
- MYSQL_HOST (hoặc HOST)
- MYSQL_PORT (thường 3306)
- MYSQL_DATABASE (hoặc DB_NAME)
- MYSQL_USER (hoặc USER, thường root)
- MYSQL_PASSWORD (hoặc PASSWORD)
- MYSQL_URL (connection string, có thể dùng trực tiếp)

Hoặc nếu thấy "Generate $DATABASE_URL":
- Nó sẽ là: mysql://user:pass@host:port/database
```

#### **3.3 Copy Connection String (Cách 1 - Dễ nhất)**
```
Railway MySQL tab → Variables
Tìm và copy "MYSQL_URL" hoặc tạo environment variable:

DB_CONNECTION_STRING=<paste url>
```

#### **3.4 Hoặc Điền Thủ Công (Cách 2)**
```
Nếu dùng individual variables:
- DB_HOST: <mysql host từ Railway>
- DB_PORT: 3306
- DB_NAME: railway (default name)
- DB_USER: root
- DB_PASSWORD: <password từ Railway>
```

---

### **PHẦN 4: NODE.JS DEPLOYMENT**

#### **4.1 Deploy App**
```
1. Railway Dashboard (trang chủ)
2. Click "New Project"
3. Chọn "Deploy from GitHub repo"
4. Nhập "docshare" (repository name)
5. Chọn repository của bạn
6. Click "Deploy"
7. Chờ deploy (~2 phút)

Status sẽ thay đổi:
- Building... → Deploying... → Running ✅
```

#### **4.2 Cấu hình Environment Variables**

**Railway sẽ tự thêm 1 số biến từ MySQL:**
- DATABASE_URL hoặc MYSQL_URL

**Bạn cần thêm các biến khác:**

Mở Railway Dashboard → Node.js Service → Variables

Thêm các biến sau:

```env
# Server
PORT=3000
NODE_ENV=production

# Database (nếu DATABASE_URL chưa có)
DB_HOST=<from MySQL service>
DB_PORT=3306
DB_NAME=railway
DB_USER=root
DB_PASSWORD=<from MySQL service>

# JWT
JWT_SECRET=your_super_secret_key_change_this_in_production
JWT_EXPIRY=7d
```

#### **4.3 Deploy Lại (sau thêm variables)**
```
1. Dashboard → Deployments tab
2. Click "Trigger deploy"
3. Hoặc: git push origin main (tự deploy)
4. Chờ ~2 phút
```

---

### **PHẦN 5: VERIFY DEPLOYMENT**

#### **5.1 Lấy URL**
```
Railway Dashboard → Node.js Service
Chọn "Domains" hoặc "Environment"
Copy URL: https://docshare-production-xxxx.railway.app
```

#### **5.2 Truy cập Website**
```
1. Mở URL trên browser
2. Phải thấy homepage ✅

Nếu blank hoặc error:
- Xem Logs tab (tìm error)
- Kiểm tra Variables
- Restart deployment
```

#### **5.3 Test Login**
```
1. Click "Đăng nhập"
2. Email: nguyenvana@example.com
3. Password: password123
4. Phải login thành công ✅
```

#### **5.4 Test Upload**
```
1. Click "📤 Upload"
2. Drag-drop 1 file bất kỳ
3. Điền title, category, v.v.
4. Upload
5. Phải thấy tài liệu mới ✅

Điều này chứng minh:
- Server chạy đúng
- MySQL hoạt động
- Files upload lưu được
```

---

## 📊 RAILWAY DASHBOARD

### **Tabs Quan Trọng**

**Deployments:**
- Xem lịch sử deploy
- Xem status: Running, Failed, Building
- Trigger manual deploy

**Logs:**
- Xem output server
- Nếu error → sẽ thấy ở đây
- Dùng để debug

**Variables:**
- Quản lý environment variables
- Thêm/xóa/sửa biến
- Sau thay đổi → trigger deploy

**Domains:**
- Quản lý custom domain
- Xem URL hiện tại
- Thêm domain mua từ Namecheap, v.v.

**Analytics:**
- CPU, Memory usage
- Network traffic
- Response time

---

## 🔄 UPDATE CODE (Sau Này)

Mỗi lần code thay đổi:

```bash
cd e:\DUAN1

# Sửa code...

git add .
git commit -m "Update: [mô tả thay đổi]"
git push origin main

# Railway sẽ tự detect push
# Tự deploy trong 2-3 phút
# Xem status ở Dashboard → Deployments
```

---

## 🔐 DATABASE MANAGEMENT

### **Thêm Dữ Liệu Manual**

Railway không có PHPMyAdmin built-in, nhưng bạn có thể:

**Option 1: Dùng MySQL CLI (nếu có)**
```bash
mysql -h <host> -u <user> -p<password> <database>
# Gõ câu SQL
```

**Option 2: Dùng DBeaver (Desktop Tool)**
```
1. Download: dbeaver.io
2. New Database Connection → MySQL
3. Điền Railway credentials
4. Browse/manage data GUI
```

**Option 3: Dùng Railway Dashboard**
```
MySQL Service → Logs
Xem data được tạo có đúng không
```

---

## ⚠️ TROUBLESHOOTING

### **Issue 1: "Build failed"**
```
Nguyên nhân: Lỗi code hoặc dependencies
Giải pháp:
1. Xem Logs tab
2. Kiểm tra error message
3. Sửa code tại e:\DUAN1
4. git push origin main để deploy lại
```

### **Issue 2: "Cannot connect to database"**
```
Nguyên nhân: DB variables sai
Giải pháp:
1. Railway Dashboard → MySQL tab
2. Copy credentials một lần nữa
3. Variables tab → Cập nhật DB_HOST, DB_PASSWORD, v.v.
4. Trigger deploy
```

### **Issue 3: "Website blank/404"**
```
Nguyên nhân: Server không start đúng
Giải pháp:
1. Logs tab → Xem error
2. Kiểm tra PORT=3000 trong Variables
3. Kiểm tra package.json: "start": "node server-mysql.js"
4. git push -u origin main
```

### **Issue 4: "Login failed"**
```
Nguyên nhân: Có thể sample data chưa seed
Giải pháp:
1. Kiểm tra MySQL hoạt động
2. Xem Logs → Tìm "Sample data seeded"
3. Nếu không thấy → Trigger deploy lại
```

### **Issue 5: "Upload không hoạt động"**
```
Nguyên nhân: File không save vào DB
Giải pháp:
1. Kiểm tra MySQL connection
2. Xem Logs → Error message
3. Kiểm tra uploads folder write permission
4. DBeaver → Check documents table
```

---

## 💰 PRICING

**Railway Free Tier:**
- $5/tháng credit miễn phí
- Đủ cho: 1 Node.js app + 1 MySQL database

**Sau khi hết $5:**
- $0.0011/CPU-hour
- $0.10/GB-month (storage)
- Tính tổng chi phí

**Ước tính:**
- App nhỏ (1-1000 users): $0-5/tháng
- App vừa (1000-10k users): $5-20/tháng

---

## 🎁 OPTIONAL: Custom Domain

Muốn `docshare.vn` thay vì `docshare-xxxx.railway.app`?

### **Cách 1: Namecheap.com**
```
1. Namecheap.com → Tìm .vn domain
2. Mua domain (~100k/năm)
3. Tìm DNS settings
4. Trỏ đến Railway (Railway sẽ hướng dẫn)
5. Railway → Domains → Add custom domain
6. Website có URL đẹp! ✨
```

### **Cách 2: Cloudflare (miễn phí)**
```
1. Cloudflare.com → Sign up
2. Add your site
3. Cấu hình DNS
4. Railway → Domains → Add custom domain
5. Cũng được! 
```

---

## 📋 FINAL CHECKLIST

```
GitHub:
[✓] GitHub account tạo
[✓] Repository "docshare" tạo
[✓] Code push lên
[✓] Files visible trên GitHub

Railway MySQL:
[✓] Railway account tạo (GitHub)
[✓] MySQL service tạo
[✓] Connection string có
[✓] Credentials copied

Railway Node.js:
[✓] GitHub repo connected
[✓] Deploy thành công
[✓] Status: Running ✅
[✓] URL copied

Configuration:
[✓] PORT=3000 set
[✓] NODE_ENV=production set
[✓] DB_HOST, DB_USER, DB_PASSWORD set
[✓] JWT_SECRET set
[✓] Trigger deploy lại

Testing:
[✓] Website load (URL mở được)
[✓] Login hoạt động
[✓] Upload hoạt động
[✓] Data persist (refresh → data vẫn ở)
[✓] MySQL connected (Logs không error)
```

---

## 🌍 WEBSITE LIVE! 🎉

Chúc mừng! Website của bạn đã:
- ✅ Chạy 24/7 trên Railway
- ✅ Có MySQL database
- ✅ Accessible từ internet
- ✅ Auto-deploy khi push GitHub
- ✅ Có monitoring & logs
- ✅ Có custom domain (nếu cần)

---

## 📞 SUPPORT

- Railway Docs: https://docs.railway.app
- Railway Support: support@railway.app
- Railway Discord: https://discord.gg/railway

---

**Status:** 🚀 Deployed!  
**Website URL:** https://docshare-xxxx.railway.app  
**Database:** MySQL (Railway)  
**Cost:** Free ($5 credit/tháng)  
**Uptime:** 99.9%  

---

**Chúc mừng! Website của bạn đã sống trên internet! 🎉🚀**
