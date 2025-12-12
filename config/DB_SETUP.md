# MySQL Database Configuration

Để kết nối với MySQL, tạo file `.env` trong thư mục gốc với nội dung:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=3306
DB_NAME=docshare_db
DB_USER=root
DB_PASSWORD=root

# JWT
JWT_SECRET=your_secret_key_here_change_in_production
JWT_EXPIRY=7d
```

## Cài đặt MySQL

### Windows:
1. Tải MySQL Community Server từ https://dev.mysql.com/downloads/mysql/
2. Cài đặt với default settings
3. MySQL sẽ chạy trên `localhost:3306`

### Hoặc sử dụng XAMPP:
1. Tải XAMPP từ https://www.apachefriends.org/
2. Chạy XAMPP Control Panel
3. Click "Start" cho MySQL

## Tạo Database

Mở MySQL Command Line hoặc MySQL Workbench:

```sql
CREATE DATABASE docshare_db;
USE docshare_db;
```

## Chạy Server

```bash
npm start
```

Server sẽ:
1. ✅ Kết nối MySQL
2. ✅ Tạo tất cả tables
3. ✅ Seed dữ liệu mẫu
4. ✅ Chạy trên http://localhost:5000

## Tài Khoản Mẫu

```
Email: nguyenvana@example.com
Password: password123

Email: tranthib@example.com
Password: password123

Admin:
Email: admin@docshare.com
Password: admin123456
```
