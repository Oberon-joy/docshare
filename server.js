const express = require('express');
const path = require('path');
const cors = require('cors');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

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

// ==================== DATA STORAGE (In-Memory) ====================
let documents = [
  {
    id: 'doc-1',
    title: 'Giáo trình Toán Cao Cấp',
    description: 'Tài liệu đầy đủ về toán cao cấp cho sinh viên năm 1',
    category: 'Toán học',
    subject: 'Toán Cao Cấp',
    author: 'Thầy Nguyễn Văn A',
    uploadedBy: 'user-1',
    uploadDate: '2024-11-15',
    downloads: 245,
    likes: 89,
    tags: ['Toán', 'Cao Cấp', 'Giáo trình'],
    fileType: 'pdf',
    fileSize: '5.2MB',
    thumbnail: 'https://via.placeholder.com/200x280?text=Toán+Cao+Cấp'
  },
  {
    id: 'doc-2',
    title: 'Web Development với JavaScript',
    description: 'Hướng dẫn toàn diện về phát triển web với JavaScript hiện đại',
    category: 'Lập trình',
    subject: 'Web Development',
    author: 'Cô Trần Thị B',
    uploadedBy: 'user-2',
    uploadDate: '2024-11-10',
    downloads: 523,
    likes: 156,
    tags: ['JavaScript', 'Web', 'Frontend'],
    fileType: 'pdf',
    fileSize: '8.7MB',
    thumbnail: 'https://via.placeholder.com/200x280?text=Web+Dev'
  },
  {
    id: 'doc-3',
    title: 'Tiếng Anh Giao Tiếp IELTS',
    description: 'Tài liệu luyện thi IELTS Speaking và Writing',
    category: 'Ngoại ngữ',
    subject: 'Tiếng Anh',
    author: 'Mr. John Smith',
    uploadedBy: 'user-3',
    uploadDate: '2024-11-05',
    downloads: 312,
    likes: 98,
    tags: ['Tiếng Anh', 'IELTS', 'Giao tiếp'],
    fileType: 'pdf',
    fileSize: '6.1MB',
    thumbnail: 'https://via.placeholder.com/200x280?text=IELTS'
  }
];

let users = [
  {
    id: 'user-1',
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@example.com',
    password: 'hashed_password_1',
    role: 'user',
    avatar: 'https://ui-avatars.com/api/?name=Nguyễn+Văn+A&background=3B82F6&color=fff',
    points: 150,
    tier: 'Gold',
    uploadedDocs: ['doc-1'],
    bookmarks: ['doc-2', 'doc-3']
  },
  {
    id: 'user-2',
    name: 'Trần Thị B',
    email: 'tranthib@example.com',
    password: 'hashed_password_2',
    role: 'user',
    avatar: 'https://ui-avatars.com/api/?name=Trần+Thị+B&background=0EA5E9&color=fff',
    points: 320,
    tier: 'Diamond',
    uploadedDocs: ['doc-2'],
    bookmarks: ['doc-1']
  }
];

let currentUser = null;

// ==================== ROUTES ====================

// API: Lấy tất cả tài liệu
app.get('/api/documents', (req, res) => {
  const { search, category, subject } = req.query;
  let result = [...documents];

  if (search) {
    result = result.filter(doc =>
      doc.title.toLowerCase().includes(search.toLowerCase()) ||
      doc.description.toLowerCase().includes(search.toLowerCase()) ||
      doc.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
    );
  }

  if (category) {
    result = result.filter(doc => doc.category === category);
  }

  if (subject) {
    result = result.filter(doc => doc.subject === subject);
  }

  res.json(result);
});

// API: Lấy chi tiết tài liệu
app.get('/api/documents/:id', (req, res) => {
  const doc = documents.find(d => d.id === req.params.id);
  if (!doc) {
    return res.status(404).json({ message: 'Document not found' });
  }
  res.json(doc);
});

// API: Tải lên tài liệu
app.post('/api/documents/upload', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const { title, description, category, subject, tags } = req.body;
    const newDoc = {
      id: 'doc-' + uuidv4().substring(0, 8),
      title: title || req.file.originalname,
      description: description || '',
      category: category || 'Khác',
      subject: subject || 'Chung',
      author: 'Unknown',
      uploadedBy: currentUser?.id || 'anonymous',
      uploadDate: new Date().toISOString().split('T')[0],
      downloads: 0,
      likes: 0,
      tags: tags ? tags.split(',').map(t => t.trim()) : [],
      fileType: path.extname(req.file.filename).substring(1),
      fileSize: (req.file.size / 1024 / 1024).toFixed(2) + 'MB',
      thumbnail: 'https://via.placeholder.com/200x280?text=' + encodeURIComponent(title || 'Document'),
      fileName: req.file.filename,
      filePath: req.file.path
    };

    documents.push(newDoc);
    res.status(201).json(newDoc);
  } catch (error) {
    res.status(500).json({ message: 'Upload failed', error: error.message });
  }
});

// API: Tăng lượt tải
app.post('/api/documents/:id/download', (req, res) => {
  const doc = documents.find(d => d.id === req.params.id);
  if (!doc) {
    return res.status(404).json({ message: 'Document not found' });
  }
  doc.downloads += 1;
  res.json({ message: 'Download counted', downloads: doc.downloads });
});

// API: Thích tài liệu
app.post('/api/documents/:id/like', (req, res) => {
  const doc = documents.find(d => d.id === req.params.id);
  if (!doc) {
    return res.status(404).json({ message: 'Document not found' });
  }
  doc.likes += 1;
  res.json({ message: 'Liked', likes: doc.likes });
});

// API: Bookmark tài liệu
app.post('/api/bookmarks/:id', (req, res) => {
  if (!currentUser) {
    return res.status(401).json({ message: 'Not authenticated' });
  }
  if (!currentUser.bookmarks.includes(req.params.id)) {
    currentUser.bookmarks.push(req.params.id);
  }
  res.json({ message: 'Bookmarked', bookmarks: currentUser.bookmarks });
});

// API: Đăng nhập
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  currentUser = { ...user };
  res.json({
    message: 'Login successful',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      role: user.role
    }
  });
});

// API: Đăng ký
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;

  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'Email already exists' });
  }

  const newUser = {
    id: 'user-' + uuidv4().substring(0, 8),
    name,
    email,
    password,
    role: 'user',
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=3B82F6&color=fff`,
    points: 0,
    tier: 'Bronze',
    uploadedDocs: [],
    bookmarks: []
  };

  users.push(newUser);
  currentUser = { ...newUser };

  res.status(201).json({
    message: 'Registration successful',
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      avatar: newUser.avatar,
      role: newUser.role
    }
  });
});

// API: Lấy thông tin user hiện tại
app.get('/api/auth/me', (req, res) => {
  if (!currentUser) {
    return res.status(401).json({ message: 'Not authenticated' });
  }
  res.json(currentUser);
});

// API: Đăng xuất
app.post('/api/auth/logout', (req, res) => {
  currentUser = null;
  res.json({ message: 'Logged out' });
});

// API: Lấy danh sách categories
app.get('/api/categories', (req, res) => {
  const categories = [...new Set(documents.map(d => d.category))];
  res.json(categories);
});

// API: Lấy danh sách subjects
app.get('/api/subjects', (req, res) => {
  const subjects = [...new Set(documents.map(d => d.subject))];
  res.json(subjects);
});

// API: Admin - Thống kê
app.get('/api/admin/stats', (req, res) => {
  if (currentUser?.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized' });
  }

  res.json({
    totalDocuments: documents.length,
    totalUsers: users.length,
    totalDownloads: documents.reduce((sum, d) => sum + d.downloads, 0),
    totalLikes: documents.reduce((sum, d) => sum + d.likes, 0),
    categoriesCount: [...new Set(documents.map(d => d.category))].length
  });
});

// ==================== ERROR HANDLING ====================
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Server error', error: err.message });
});

// ==================== START SERVER ====================
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`📚 Open http://localhost:${PORT} in your browser`);
});
