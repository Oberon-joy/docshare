// Database initialization and seeding
const sequelize = require('../config/database');
const User = require('../models/User');
const Document = require('../models/Document');
const Bookmark = require('../models/Bookmark');

async function initializeDatabase() {
  try {
    console.log('🔄 Syncing database...');
    await sequelize.sync({ alter: true });
    console.log('✅ Database synced successfully');

    // Check if data already exists
    const userCount = await User.count();
    if (userCount === 0) {
      console.log('📝 Seeding sample data...');
      
      // Create sample users
      const user1 = await User.create({
        name: 'Nguyễn Văn A',
        email: 'nguyenvana@example.com',
        password: 'password123',
        role: 'user',
        points: 150,
        tier: 'Silver',
      });

      const user2 = await User.create({
        name: 'Trần Thị B',
        email: 'tranthib@example.com',
        password: 'password123',
        role: 'user',
        points: 250,
        tier: 'Gold',
      });

      const admin = await User.create({
        name: 'Admin System',
        email: 'admin@docshare.com',
        password: 'admin123456',
        role: 'admin',
        points: 1000,
        tier: 'Diamond',
      });

      // Create sample documents
      await Document.create({
        title: 'Giáo Trình Toán Cao Cấp A1',
        description: 'Giáo trình toàn diện về giải tích và đại số tuyến tính',
        category: 'Toán học',
        subject: 'Giải tích',
        tags: ['toán', 'giải tích', 'cao cấp'],
        fileUrl: 'uploads/toan-cao-cap-a1.pdf',
        fileName: 'toan-cao-cap-a1.pdf',
        fileType: 'application/pdf',
        fileSize: 2500000,
        thumbnail: 'https://via.placeholder.com/300x400/3B82F6/FFFFFF?text=Toan+Cao+Cap+A1',
        likes: 45,
        downloads: 120,
        views: 230,
        userId: user1.id,
      });

      await Document.create({
        title: 'Lập Trình Web với Node.js',
        description: 'Hướng dẫn chi tiết về phát triển ứng dụng web sử dụng Node.js và Express',
        category: 'Tin học',
        subject: 'Lập trình',
        tags: ['nodejs', 'web', 'javascript'],
        fileUrl: 'uploads/nodejs-web-programming.pdf',
        fileName: 'nodejs-web-programming.pdf',
        fileType: 'application/pdf',
        fileSize: 3200000,
        thumbnail: 'https://via.placeholder.com/300x400/0EA5E9/FFFFFF?text=Node.js+Web',
        likes: 78,
        downloads: 156,
        views: 340,
        userId: user2.id,
      });

      await Document.create({
        title: 'Kinh Tế Vĩ Mô - Chương 1-5',
        description: 'Các khái niệm cơ bản về kinh tế vĩ mô, lạm phát, thất nghiệp',
        category: 'Kinh tế',
        subject: 'Kinh tế Vĩ mô',
        tags: ['kinh tế', 'vĩ mô', 'lạm phát'],
        fileUrl: 'uploads/kinh-te-vi-mo.docx',
        fileName: 'kinh-te-vi-mo.docx',
        fileType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        fileSize: 1800000,
        thumbnail: 'https://via.placeholder.com/300x400/F5A623/FFFFFF?text=Kinh+Te+Vi+Macro',
        likes: 32,
        downloads: 89,
        views: 156,
        userId: user1.id,
      });

      console.log('✅ Sample data seeded successfully');
    } else {
      console.log(`📊 Database already contains ${userCount} users`);
    }
  } catch (error) {
    console.error('❌ Database initialization error:', error);
    process.exit(1);
  }
}

module.exports = initializeDatabase;
