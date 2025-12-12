# 🚀 DEPLOYMENT GUIDE - MovieFlow

Hướng dẫn deploy ứng dụng lên production server

## 📋 Mục Lục
1. [Local Development](#local-development)
2. [Docker Deployment](#docker-deployment)
3. [VPS/Cloud Deployment](#vpscloud-deployment)
4. [Heroku Deployment](#heroku-deployment)
5. [GitHub Actions CI/CD](#github-actions-cicd)

---

## 🖥️ Local Development

### Setup
```bash
npm install
npm run db:init
npm run dev
```

**URL**: http://localhost:5000

---

## 🐳 Docker Deployment

### Yêu cầu
- Docker Desktop đã cài
- Docker Compose

### Bước 1: Cấu hình
```bash
cp .env.example .env
# Sửa .env với settings của bạn
```

### Bước 2: Build & Run
```bash
docker-compose up -d
```

### Bước 3: Khởi tạo Database
```bash
docker-compose exec app npm run db:init
```

### Bước 4: Kiểm tra
```bash
docker-compose ps          # Xem status
docker-compose logs -f app # Xem logs
```

### Tắt
```bash
docker-compose down
```

**URL**: http://localhost

---

## ☁️ VPS/Cloud Deployment

### Setup VPS (Ubuntu 20.04)

#### 1. Kết nối SSH
```bash
ssh root@your-server-ip
```

#### 2. Update System
```bash
apt update && apt upgrade -y
```

#### 3. Cài Node.js
```bash
curl -sL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
node -v && npm -v
```

#### 4. Cài MySQL
```bash
apt install -y mysql-server
mysql_secure_installation
```

#### 5. Cài Nginx
```bash
apt install -y nginx
systemctl start nginx
systemctl enable nginx
```

#### 6. Cài PM2
```bash
npm install -g pm2
pm2 completion install
```

### Deploy Ứng Dụng

#### 1. Clone Repository
```bash
cd /var/www
git clone https://github.com/yourusername/movieflow.git
cd movieflow
```

#### 2. Cài Dependencies
```bash
npm install --production
```

#### 3. Cấu hình Environment
```bash
nano .env
```
Nhập:
```env
NODE_ENV=production
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your-password
```

#### 4. Khởi tạo Database
```bash
npm run db:init
```

#### 5. Chạy với PM2
```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

#### 6. Cấu hình Nginx
```bash
nano /etc/nginx/sites-available/movieflow
# Copy nội dung từ nginx.conf
```

Enable:
```bash
ln -s /etc/nginx/sites-available/movieflow /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

#### 7. SSL Certificate (Let's Encrypt)
```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d movieflow.com -d www.movieflow.com
```

### Monitoring
```bash
pm2 monit                    # Monitor real-time
pm2 logs                     # Xem logs
pm2 restart all              # Restart
pm2 stop all                 # Stop
```

### Backup Database
```bash
mysqldump -u root -p movie_db > backup.sql
```

### Restore Database
```bash
mysql -u root -p movie_db < backup.sql
```

---

## 📦 Heroku Deployment

### Yêu cầu
- Heroku account (https://www.heroku.com)
- Heroku CLI cài đặt

### Bước 1: Login
```bash
heroku login
```

### Bước 2: Tạo App
```bash
heroku create movieflow-app
```

### Bước 3: Add Database
```bash
heroku addons:create cleardb:ignite
```

### Bước 4: Set Environment
```bash
heroku config:set JWT_SECRET=your-secret-key
heroku config:set NODE_ENV=production
```

### Bước 5: Deploy
```bash
git push heroku main
```

### Bước 6: Initialize DB
```bash
heroku run npm run db:init
```

### Bước 7: Monitor
```bash
heroku logs --tail
heroku open
```

---

## 🔄 GitHub Actions CI/CD

### File: `.github/workflows/deploy.yml`

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Deploy to VPS
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.VPS_HOST }}
          username: ${{ secrets.VPS_USER }}
          key: ${{ secrets.VPS_SSH_KEY }}
          script: |
            cd /var/www/movieflow
            git pull origin main
            npm install --production
            pm2 reload ecosystem.config.js
```

---

## 🔒 Security Checklist

- ✅ Đổi `JWT_SECRET` trong .env
- ✅ Cấu hình CORS cho domain của bạn
- ✅ SSL Certificate (Let's Encrypt)
- ✅ Firewall rules (Allow 80, 443)
- ✅ Regular backups
- ✅ Monitor logs
- ✅ Update dependencies: `npm audit`
- ✅ Env variables bảo mật

---

## 📊 Performance Tuning

### Node.js
```bash
# Tăng max connections
node --max_old_space_size=2048 server.js
```

### MySQL
```sql
-- Tăng max connections
SET GLOBAL max_connections = 1000;

-- Tăng buffer
SET GLOBAL innodb_buffer_pool_size = 4GB;
```

### Nginx
```nginx
# Tăng worker connections
worker_connections 1024;

# Enable caching
proxy_cache_path /tmp/cache levels=1:2 keys_zone=api_cache:10m;
```

---

## 📈 Monitoring & Logging

### PM2 Monitoring
```bash
pm2 monit
pm2 web
```

Visit: http://server-ip:9615

### Log Files
```bash
# Application logs
pm2 logs app

# Nginx access
tail -f /var/log/nginx/movieflow_access.log

# Nginx error
tail -f /var/log/nginx/movieflow_error.log

# MySQL
tail -f /var/log/mysql/error.log
```

### System Monitoring
```bash
# CPU & Memory
top

# Disk usage
df -h

# Network
netstat -an
```

---

## 🆘 Troubleshooting

### Port Already in Use
```bash
lsof -i :5000
kill -9 <PID>
```

### Database Connection Error
```bash
# Check MySQL
mysql -u root -p
mysql> SHOW DATABASES;
```

### Nginx Not Proxying
```bash
# Check Nginx status
systemctl status nginx
nginx -t  # Test config
systemctl restart nginx
```

### PM2 Not Starting
```bash
pm2 start ecosystem.config.js --no-daemon
```

---

## 📋 Pre-Deployment Checklist

- [ ] Code reviewed & tested
- [ ] Environment variables configured
- [ ] Database backed up
- [ ] SSL certificate ready
- [ ] Firewall rules set
- [ ] DNS pointing to server
- [ ] Email notifications configured
- [ ] Monitoring setup
- [ ] Load balancer configured (if needed)
- [ ] CDN setup (if needed)

---

## 🚀 Go Live Steps

1. **Test on Staging**
   - Deploy to test server first
   - Run full test suite
   - Check API responses

2. **Database Migration**
   - Backup current database
   - Run migrations
   - Verify data integrity

3. **Blue-Green Deployment**
   - Run new version alongside old
   - Test thoroughly
   - Switch traffic
   - Keep old version for rollback

4. **Monitor After Deploy**
   - Check error logs
   - Monitor performance metrics
   - Watch user feedback
   - Be ready to rollback

---

## 🔄 Rollback Procedure

### With PM2
```bash
pm2 save
pm2 restart all
```

### Manual
```bash
git revert HEAD
npm install
pm2 restart app
```

---

## 📞 Support Resources

- Heroku Docs: https://devcenter.heroku.com
- PM2 Docs: https://pm2.keymetrics.io
- Nginx Docs: https://nginx.org/en/docs/
- MySQL Docs: https://dev.mysql.com/doc/
- Docker Docs: https://docs.docker.com

---

**Happy Deployment! 🎉**
