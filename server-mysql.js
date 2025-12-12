const express = require('express');
const path = require('path');
const cors = require('cors');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

// Database imports
const sequelize = require('./config/database');
const User = require('./models/User');
const Document = require('./models/Document');
const Bookmark = require('./models/Bookmark');
const initializeDatabase = require('./config/seedDb');

const app = express();
const PORT = process.env.PORT || 5000;

// ==================== MIDDLEWARE ====================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// ==================== MULTER CONFIG (File Upload) ====================
const uploadDir = path.join(__dirname, 'uploads');
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = uuidv4() + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
  fileFilter: (req, file, cb) => {
    const allowedMimes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'application/zip'
    ];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type'));
    }
  }
});

// ==================== SESSION TRACKING ====================
let currentUser = null;

// ==================== ROUTES: DOCUMENTS ====================

// GET all documents
app.get('/api/documents', async (req, res) => {
  try {
    const documents = await Document.findAll({
      include: {
        model: User,
        as: 'author',
        attributes: ['id', 'name', 'avatar']
      }
    });
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch documents', details: error.message });
  }
});

// GET single document
app.get('/api/documents/:id', async (req, res) => {
  try {
    const document = await Document.findByPk(req.params.id, {
      include: {
        model: User,
        as: 'author',
        attributes: ['id', 'name', 'avatar', 'email']
      }
    });
    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }
    res.json(document);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch document', details: error.message });
  }
});

// POST upload document
app.post('/api/documents/upload', upload.single('file'), async (req, res) => {
  try {
    if (!currentUser) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { title, description, category, subject, tags } = req.body;

    const document = await Document.create({
      title: title || req.file.originalname,
      description: description || '',
      category: category || 'Chưa phân loại',
      subject: subject || 'Khác',
      tags: tags ? JSON.parse(tags) : [],
      fileUrl: `/uploads/${req.file.filename}`,
      fileName: req.file.originalname,
      fileType: req.file.mimetype,
      fileSize: req.file.size,
      userId: currentUser.id
    });

    res.json({
      success: true,
      message: 'Document uploaded successfully',
      data: document
    });
  } catch (error) {
    res.status(500).json({ error: 'Upload failed', details: error.message });
  }
});

// POST download document
app.post('/api/documents/:id/download', async (req, res) => {
  try {
    const document = await Document.findByPk(req.params.id);
    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    // Update download count
    await document.increment('downloads');

    res.json({
      success: true,
      message: 'Download recorded',
      fileUrl: document.fileUrl
    });
  } catch (error) {
    res.status(500).json({ error: 'Download failed', details: error.message });
  }
});

// POST like document
app.post('/api/documents/:id/like', async (req, res) => {
  try {
    const document = await Document.findByPk(req.params.id);
    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    await document.increment('likes');
    res.json({ success: true, likes: document.likes + 1 });
  } catch (error) {
    res.status(500).json({ error: 'Like failed', details: error.message });
  }
});

// ==================== ROUTES: CATEGORIES & SUBJECTS ====================

app.get('/api/categories', (req, res) => {
  const categories = [
    'Tin học',
    'Toán học',
    'Vật lý',
    'Hóa học',
    'Kinh tế',
    'Tiếng Anh'
  ];
  res.json(categories);
});

app.get('/api/subjects', (req, res) => {
  const subjects = {
    'Tin học': ['Lập trình', 'Cơ sở dữ liệu', 'Web Development'],
    'Toán học': ['Giải tích', 'Đại số tuyến tính', 'Xác suất thống kê'],
    'Vật lý': ['Cơ học', 'Điện từ', 'Quang học'],
    'Hóa học': ['Hóa học vô cơ', 'Hóa học hữu cơ', 'Hóa lý'],
    'Kinh tế': ['Kinh tế Vi mô', 'Kinh tế Vĩ mô', 'Tài chính'],
    'Tiếng Anh': ['Grammar', 'Listening', 'Reading']
  };
  res.json(subjects);
});

// ==================== ROUTES: AUTHENTICATION ====================

// POST login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    currentUser = user;

    res.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        points: user.points,
        tier: user.tier
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed', details: error.message });
  }
});

// POST register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'All fields required' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    const user = await User.create({
      name,
      email,
      password
    });

    currentUser = user;

    res.json({
      success: true,
      message: 'Registration successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        points: user.points,
        tier: user.tier
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed', details: error.message });
  }
});

// GET current user
app.get('/api/auth/me', (req, res) => {
  if (!currentUser) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  res.json({
    id: currentUser.id,
    name: currentUser.name,
    email: currentUser.email,
    role: currentUser.role,
    avatar: currentUser.avatar,
    points: currentUser.points,
    tier: currentUser.tier
  });
});

// POST logout
app.post('/api/auth/logout', (req, res) => {
  currentUser = null;
  res.json({ success: true, message: 'Logout successful' });
});

// ==================== ROUTES: BOOKMARKS ====================

app.post('/api/bookmarks/:documentId', async (req, res) => {
  try {
    if (!currentUser) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const bookmark = await Bookmark.create({
      userId: currentUser.id,
      documentId: req.params.documentId
    });

    res.json({
      success: true,
      message: 'Bookmark added',
      data: bookmark
    });
  } catch (error) {
    res.status(500).json({ error: 'Bookmark failed', details: error.message });
  }
});

// ==================== ROUTES: ADMIN ====================

app.get('/api/admin/stats', async (req, res) => {
  try {
    if (!currentUser || currentUser.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const totalDocuments = await Document.count();
    const totalUsers = await User.count();
    const totalDownloads = await Document.sum('downloads');
    const totalLikes = await Document.sum('likes');

    res.json({
      totalDocuments,
      totalUsers,
      totalDownloads: totalDownloads || 0,
      totalLikes: totalLikes || 0
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats', details: error.message });
  }
});

// ==================== ERROR HANDLING ====================

app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

// ==================== SERVER STARTUP ====================

async function startServer() {
  try {
    // Test database connection
    await sequelize.authenticate();
    console.log('✅ Database connection successful');

    // Initialize database
    await initializeDatabase();

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
      console.log(`📚 Open http://localhost:${PORT} in your browser`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
