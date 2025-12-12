# 🎨 VISUAL GUIDE: DATABASE ARCHITECTURE

## 🏗️ SYSTEM ARCHITECTURE

```
┌─────────────────────────────────────────────────────────────┐
│                     DOCSHARE SYSTEM v2.0                    │
└─────────────────────────────────────────────────────────────┘

                         ┌─────────────┐
                         │  Frontend   │
                         │  (HTML/CSS) │
                         └──────┬──────┘
                                │
                         ┌──────▼──────┐
                         │   Browser   │
                         │  (JavaScript)
                         └──────┬──────┘
                                │
                        HTTP/REST Requests
                                │
                         ┌──────▼──────────────┐
                         │   Express Server    │
                         │  (server-mysql.js)  │
                         └──────┬──────────────┘
                                │
                    ┌───────────┼────────────┐
                    │           │            │
              ┌─────▼──┐  ┌─────▼──┐  ┌──────▼──┐
              │ Multer │  │ Sequelize│  │CORS/Auth│
              │ Upload │  │   ORM   │  │Middleware
              └─────────┘  └─────┬──┘  └─────────┘
                                 │
                         ┌───────▼────────┐
                         │  MySQL Database│
                         │   docshare_db  │
                         └────────────────┘
                                 │
                    ┌────────────┼────────────┐
                    │            │            │
              ┌─────▼──┐   ┌──────▼──┐  ┌─────▼───┐
              │  users │   │documents │  │bookmarks│
              │(3 cols)│   │(12 cols) │  │(3 cols) │
              └────────┘   └──────────┘  └─────────┘

              ┌────────────┐  ┌──────────────┐
              │  Uploads   │  │  localStorage│
              │   Folder   │  │   (Frontend) │
              └────────────┘  └──────────────┘
```

---

## 📊 DATABASE SCHEMA

```
┌──────────────────────────────────┐
│           users (3)              │
├──────────────────────────────────┤
│ id (UUID)        [PK]            │
│ name             VARCHAR(255)    │
│ email            VARCHAR(255)    │ ← UNIQUE
│ password         VARCHAR(255)    │ ← BCRYPT HASHED
│ role             ENUM(user|admin)│
│ avatar           VARCHAR(500)    │
│ points           INT             │
│ tier             ENUM(4 values)  │
│ createdAt        DATETIME        │
│ updatedAt        DATETIME        │
└──────────────────────────────────┘
         │
         │ 1:N (userId)
         │
         ▼
┌──────────────────────────────────┐
│       documents (3)              │
├──────────────────────────────────┤
│ id (UUID)        [PK]            │
│ title            VARCHAR(255)    │
│ description      TEXT            │
│ category         VARCHAR(100)    │
│ subject          VARCHAR(100)    │
│ tags             JSON            │
│ fileUrl          VARCHAR(500)    │
│ fileName         VARCHAR(255)    │
│ fileType         VARCHAR(50)     │
│ fileSize         BIGINT          │
│ thumbnail        VARCHAR(500)    │
│ likes            INT             │
│ downloads        INT             │
│ views            INT             │
│ userId           UUID     [FK]   │
│ createdAt        DATETIME        │
│ updatedAt        DATETIME        │
└──────────────────────────────────┘
         │         │
         │         │ 1:N
         │         │ (userId)
         │         │
    1:N  │         ▼
(documentId)   ┌──────────────────────────────────┐
         │     │      bookmarks (0+)             │
         │     ├──────────────────────────────────┤
         │     │ id (UUID)        [PK]            │
         │     │ userId           UUID     [FK]  │
         └────►│ documentId       UUID     [FK]  │
               │ createdAt        DATETIME        │
               └──────────────────────────────────┘
```

---

## 🔗 RELATIONSHIPS

```
User (1) ────────────────────┐
         has many            │
                         Documents (N)
                             │
                             │
         ┌───────────────────┴────────────────────┐
         │ "author" relationship                 │
         │ Can access: doc.author.name           │
         └───────────────────┬────────────────────┘
                             │
                             │
User (1) ────────────────────┤
         has many            │
                         Bookmarks (N)
                             │
                             │
     ┌───────────────────────┴────────────────────┐
     │ "user" relationship                        │
     │ Can access: bookmark.user.email            │
     └───────────────────────┬────────────────────┘
                             │
Document (1) ────────────────┤
         has many            │
                         Bookmarks (N)
                             │
     ┌───────────────────────┴────────────────────┐
     │ "document" relationship                    │
     │ Can access: bookmark.document.title        │
     └────────────────────────────────────────────┘
```

---

## 📝 DATA FLOW EXAMPLES

### **Example 1: User Registration**

```
Frontend (register.html)
    │
    ├─ User fills form: name, email, password
    │
    ▼
POST /api/auth/register
    │
    ├─ Validate input (length, email format)
    │
    ├─ Check if email exists in DB
    │
    ├─ Hash password with bcryptjs (10 rounds)
    │
    ├─ Create new User record
    │   - id: uuid
    │   - password: $2b$10$... (hashed)
    │   - role: 'user' (default)
    │   - points: 0 (default)
    │   - tier: 'Bronze' (default)
    │
    ▼
Response: { success: true, user: {...} }
    │
    ├─ Store to localStorage
    │
    ▼
Redirect to index.html
    │
    ├─ Load documents
    │
    ▼
User can now upload!
```

### **Example 2: Upload Document**

```
Frontend (upload.html)
    │
    ├─ User drag-drop file
    │
    ├─ Select category, subject, tags
    │
    ▼
FormData creation:
    │
    ├─ file: File object
    ├─ title: "Toán Cao Cấp A1"
    ├─ category: "Toán học"
    ├─ subject: "Giải tích"
    ├─ tags: ["toán", "cao cấp"]
    │
    ▼
POST /api/documents/upload
    │
    ├─ Multer processes file
    │   - Validate MIME type
    │   - Generate UUID filename
    │   - Save to uploads/ folder
    │
    ├─ Create Document record
    │   - id: uuid
    │   - fileUrl: /uploads/uuid.pdf
    │   - fileName: original name
    │   - fileSize: bytes
    │   - userId: currentUser.id
    │   - likes: 0 (default)
    │   - downloads: 0 (default)
    │
    ▼
Response: { success: true, data: document }
    │
    ├─ Show success message
    │
    ▼
Redirect to index.html
    │
    ├─ Document appears in grid!
    │
    ▼
Document persists in MySQL!
```

### **Example 3: User Login**

```
Frontend (login.html)
    │
    ├─ User enters email & password
    │
    ▼
POST /api/auth/login
    │
    ├─ Find user by email in DB
    │   SELECT * FROM users WHERE email = ?
    │
    ├─ Compare passwords with bcryptjs
    │   bcryptjs.compare(input, user.password_hash)
    │
    ├─ Set currentUser = user (session)
    │
    ▼
Response: { success: true, user: {...} }
    │
    ├─ Store to localStorage
    │
    ▼
Page loads, call GET /api/auth/me
    │
    ├─ Returns currentUser data
    │
    ▼
User menu shows name & avatar!
```

---

## 🗂️ FILE ORGANIZATION

```
e:\DUAN1/
│
├─ config/
│  │
│  ├─ database.js
│  │   └─ Sequelize instance
│  │   └─ Connection settings
│  │
│  └─ seedDb.js
│      └─ initializeDatabase()
│      └─ Create 3 users
│      └─ Create 3 documents
│
├─ models/
│  │
│  ├─ User.js
│  │   ├─ Fields: id, name, email, password, role, avatar, points, tier
│  │   ├─ Hooks: beforeCreate (hash password)
│  │   ├─ Method: comparePassword(pwd)
│  │   └─ Association: hasMany documents, hasMany bookmarks
│  │
│  ├─ Document.js
│  │   ├─ Fields: id, title, description, category, subject, tags,
│  │   │           fileUrl, fileName, fileType, fileSize, thumbnail,
│  │   │           likes, downloads, views, userId
│  │   └─ Association: belongsTo user
│  │
│  └─ Bookmark.js
│      ├─ Fields: id, userId, documentId
│      └─ Association: belongsTo user & document
│
├─ public/
│  └─ [HTML files + CSS + JS]
│
├─ server-mysql.js
│  └─ Main Express app
│  └─ 15+ API endpoints
│  └─ Database initialization
│
├─ .env
│  └─ DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, etc.
│
└─ package.json
   └─ mysql2, sequelize, express, multer, bcryptjs
```

---

## 🔐 PASSWORD SECURITY FLOW

```
User Input: "password123"
    │
    ▼
bcryptjs.hash("password123", 10)
    │
    ├─ Generate salt (10 rounds)
    ├─ Hash password with salt
    │
    ▼
$2b$10$N9qo8uLOickgx2ZMRZoXyeJ.ow7Kl4W...
    │
    ├─ Store in database
    │
    ▼
User logs in: "password123"
    │
    ▼
bcryptjs.compare("password123", "$2b$10$...")
    │
    ├─ Check if passwords match
    │
    ▼
true/false
```

---

## 📈 QUERY EXAMPLES

### **Get all documents with author**
```javascript
const documents = await Document.findAll({
  include: {
    model: User,
    as: 'author',
    attributes: ['id', 'name', 'avatar']
  }
});

// Output:
// [
//   {
//     id: "uuid",
//     title: "Toán Cao Cấp A1",
//     category: "Toán học",
//     author: {
//       id: "uuid",
//       name: "Nguyễn Văn A",
//       avatar: "..."
//     }
//   },
//   ...
// ]
```

### **Get user with all documents**
```javascript
const user = await User.findByPk(userId, {
  include: {
    model: Document,
    as: 'documents'
  }
});

// Output:
// {
//   id: "uuid",
//   name: "Nguyễn Văn A",
//   email: "nguyenvana@example.com",
//   documents: [
//     { id: "uuid", title: "..." },
//     { id: "uuid", title: "..." }
//   ]
// }
```

### **Increment likes**
```javascript
await document.increment('likes');

// Same as:
// UPDATE documents SET likes = likes + 1 WHERE id = ?
```

---

## 🚀 DEPLOYMENT STAGES

```
Stage 1: Development
├─ localhost:3306 (MySQL)
├─ localhost:5000 (Server)
└─ Testing locally

Stage 2: Staging
├─ Cloud MySQL (AWS RDS)
├─ Cloud Server (Heroku/Railway)
└─ Testing before production

Stage 3: Production
├─ Cloud MySQL (Production DB)
├─ Load Balanced Server
├─ SSL/TLS Encryption
├─ Daily Backups
└─ Monitoring & Alerts
```

---

## 📱 BROWSER STORAGE COMPARISON

```
┌─────────────────┬──────────┬──────────┬──────────┐
│ Storage         │ Capacity │ Lifetime │ Security │
├─────────────────┼──────────┼──────────┼──────────┤
│ localStorage    │ ~5MB     │ ∞        │ Weak     │
│ sessionStorage  │ ~5MB     │ Session  │ Weak     │
│ Cookies         │ ~4KB     │ Custom   │ HTTP-only│
│ IndexedDB       │ 50MB+    │ ∞        │ Medium   │
└─────────────────┴──────────┴──────────┴──────────┘

Current: localStorage (user data)
Future: HTTP-only cookies (JWT tokens) ← More secure
```

---

## ✨ QUICK REFERENCE

| Action | API Endpoint | Database |
|--------|-------------|----------|
| Sign up | POST /auth/register | INSERT INTO users |
| Log in | POST /auth/login | SELECT FROM users + bcryptjs.compare |
| Upload | POST /documents/upload | INSERT INTO documents |
| View docs | GET /documents | SELECT FROM documents + users (JOIN) |
| Like | POST /documents/:id/like | UPDATE documents SET likes = likes + 1 |
| Download | POST /documents/:id/download | UPDATE documents SET downloads = downloads + 1 |
| Bookmark | POST /bookmarks/:id | INSERT INTO bookmarks |

---

**Status:** ✅ Architecture Complete  
**Version:** 2.0.0  
**Date:** 2024-12-12
