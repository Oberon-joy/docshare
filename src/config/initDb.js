const mysql = require('mysql2/promise');
const bcryptjs = require('bcryptjs');

async function initializeDatabase() {
    let connection;

    try {
        // Connect to MySQL server (without database)
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
        });

        const dbName = process.env.DB_NAME || 'movie_db';

        // Drop database if exists
        console.log('Dropping existing database if it exists...');
        await connection.query(`DROP DATABASE IF EXISTS ${dbName}`);

        // Create database
        console.log('Creating database...');
        await connection.query(`CREATE DATABASE ${dbName}`);

        // Select database
        await connection.query(`USE ${dbName}`);

        // Create tables
        console.log('Creating tables...');

        // Users table
        await connection.query(`
            CREATE TABLE users (
                id INT PRIMARY KEY AUTO_INCREMENT,
                full_name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password_hash VARCHAR(255) NOT NULL,
                role ENUM('user', 'admin') DEFAULT 'user',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);

        // Movies table
        await connection.query(`
            CREATE TABLE movies (
                id INT PRIMARY KEY AUTO_INCREMENT,
                title VARCHAR(255) NOT NULL,
                description TEXT,
                year INT,
                rating DECIMAL(3, 1),
                poster VARCHAR(500),
                backdrop VARCHAR(500),
                country VARCHAR(100),
                video_link VARCHAR(500),
                type ENUM('single', 'series') DEFAULT 'single',
                episodes INT DEFAULT 1,
                views INT DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                INDEX idx_year (year),
                INDEX idx_rating (rating),
                INDEX idx_type (type),
                FULLTEXT INDEX ft_title (title, description)
            )
        `);

        // Categories table
        await connection.query(`
            CREATE TABLE categories (
                id INT PRIMARY KEY AUTO_INCREMENT,
                name VARCHAR(100) UNIQUE NOT NULL,
                description TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Movie-Category junction table
        await connection.query(`
            CREATE TABLE movie_category (
                id INT PRIMARY KEY AUTO_INCREMENT,
                movie_id INT NOT NULL,
                category_id INT NOT NULL,
                FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
                FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
                UNIQUE KEY unique_movie_category (movie_id, category_id)
            )
        `);

        // Episodes table
        await connection.query(`
            CREATE TABLE episodes (
                id INT PRIMARY KEY AUTO_INCREMENT,
                movie_id INT NOT NULL,
                episode_number INT NOT NULL,
                title VARCHAR(255),
                description TEXT,
                video_link VARCHAR(500),
                duration INT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
                UNIQUE KEY unique_episode (movie_id, episode_number)
            )
        `);

        // Comments table
        await connection.query(`
            CREATE TABLE comments (
                id INT PRIMARY KEY AUTO_INCREMENT,
                movie_id INT NOT NULL,
                user_id INT,
                author VARCHAR(255) NOT NULL,
                text TEXT NOT NULL,
                rating INT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
                INDEX idx_movie (movie_id),
                INDEX idx_created (created_at)
            )
        `);

        // Favorites table
        await connection.query(`
            CREATE TABLE favorites (
                id INT PRIMARY KEY AUTO_INCREMENT,
                user_id INT NOT NULL,
                movie_id INT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
                UNIQUE KEY unique_favorite (user_id, movie_id)
            )
        `);

        // History table
        await connection.query(`
            CREATE TABLE history (
                id INT PRIMARY KEY AUTO_INCREMENT,
                user_id INT NOT NULL,
                movie_id INT NOT NULL,
                watch_time INT DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
                UNIQUE KEY unique_history (user_id, movie_id)
            )
        `);

        // Insert default categories
        console.log('Inserting categories...');
        const categories = [
            'Hành động',
            'Tình cảm',
            'Kinh dị',
            'Hài hước',
            'Khoa học viễn tưởng',
            'Thần thoại',
            'Tâm lý',
            'Tội phạm',
            'Chính kịch',
            'Phiêu lưu'
        ];

        for (const cat of categories) {
            await connection.query('INSERT INTO categories (name) VALUES (?)', [cat]);
        }

        // Insert default admin user
        console.log('Inserting default admin user...');
        const adminPassword = await bcryptjs.hash('admin123', 10);
        await connection.query(
            'INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?)',
            ['Admin User', 'admin@movieflow.com', adminPassword, 'admin']
        );

        // Insert sample test user
        console.log('Inserting sample test user...');
        const userPassword = await bcryptjs.hash('user123', 10);
        await connection.query(
            'INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?)',
            ['Test User', 'user@test.com', userPassword, 'user']
        );

        // Insert sample movies
        console.log('Inserting sample movies...');
        const movies = [
            {
                title: 'Avengers: Endgame',
                description: 'Sau những sự kiện tàn khốc của Infinity War, Thanos để lại một số ít những người sống sót không bảo vệ để tìm kiếm sự phục hồi của họ.',
                year: 2019,
                rating: 8.4,
                country: 'Mỹ',
                type: 'single',
                poster: 'https://via.placeholder.com/300x450?text=Avengers+Endgame',
                backdrop: 'https://via.placeholder.com/1920x1080?text=Avengers+Endgame',
                video_link: 'https://www.youtube.com/embed/TcMBFSGVi1c',
                category: 'Hành động'
            },
            {
                title: 'Squid Game',
                description: 'Hàng trăm người chơi từ khắp nơi trên thế giới với những nợ nần nhấn chìm mình tham gia một cuộc thi sống còn để chơi các trò chơi từ tuổi thơ trong một nỗ lực để thắng 45.6 tỷ won.',
                year: 2021,
                rating: 8.0,
                country: 'Hàn Quốc',
                type: 'series',
                episodes: 9,
                poster: 'https://via.placeholder.com/300x450?text=Squid+Game',
                backdrop: 'https://via.placeholder.com/1920x1080?text=Squid+Game',
                video_link: 'https://www.youtube.com/embed/oqxAJKy0ii4',
                category: 'Tâm lý'
            },
            {
                title: 'The Dark Knight',
                description: 'Khi mối đe dọa được gọi là Joker tàn phá và tàn khốc trên những người dân Gotham, Batman phải chấp nhận một trong những thử thách tâm lý và vật lý lớn nhất để chống lại sự bất công.',
                year: 2008,
                rating: 9.0,
                country: 'Mỹ',
                type: 'single',
                poster: 'https://via.placeholder.com/300x450?text=The+Dark+Knight',
                backdrop: 'https://via.placeholder.com/1920x1080?text=The+Dark+Knight',
                video_link: 'https://www.youtube.com/embed/EXeTwQWrcwY',
                category: 'Hành động'
            },
            {
                title: 'Interstellar',
                description: 'Một nhóm các nhà khoa học thám hiểm được gửi thông qua một cái lỗ sâu không gian gần sao Thổ để cứu loài người.',
                year: 2014,
                rating: 8.6,
                country: 'Mỹ',
                type: 'single',
                poster: 'https://via.placeholder.com/300x450?text=Interstellar',
                backdrop: 'https://via.placeholder.com/1920x1080?text=Interstellar',
                video_link: 'https://www.youtube.com/embed/zSp1hm7eggA',
                category: 'Khoa học viễn tưởng'
            },
            {
                title: 'The Shawshank Redemption',
                description: 'Hai nam tù ác nhân hình thành một tình bạn kỳ lạ, trong khi có được một đơn vị trong kho lạnh trong thời gian dài phục vụ thời gian.',
                year: 1994,
                rating: 9.3,
                country: 'Mỹ',
                type: 'single',
                poster: 'https://via.placeholder.com/300x450?text=Shawshank',
                backdrop: 'https://via.placeholder.com/1920x1080?text=Shawshank',
                video_link: 'https://www.youtube.com/embed/6hB3S9bIaco',
                category: 'Chính kịch'
            },
            {
                title: 'Parasite',
                description: 'Gia đình lừa đảo với tham vọng lớn có kế hoạch xâm nhập vào gia đình giàu có bằng cách mạo danh một loạt các người phục vụ khác nhau.',
                year: 2019,
                rating: 8.5,
                country: 'Hàn Quốc',
                type: 'single',
                poster: 'https://via.placeholder.com/300x450?text=Parasite',
                backdrop: 'https://via.placeholder.com/1920x1080?text=Parasite',
                video_link: 'https://www.youtube.com/embed/5xH0HfJHsaY',
                category: 'Chính kịch'
            }
        ];

        for (const movie of movies) {
            const { category, ...movieData } = movie;
            const [result] = await connection.query(
                `INSERT INTO movies (title, description, year, rating, country, type, episodes, poster, backdrop, video_link)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    movieData.title,
                    movieData.description,
                    movieData.year,
                    movieData.rating,
                    movieData.country,
                    movieData.type,
                    movieData.episodes || 1,
                    movieData.poster,
                    movieData.backdrop,
                    movieData.video_link
                ]
            );

            // Add category
            const [catResult] = await connection.query(
                'SELECT id FROM categories WHERE name = ?',
                [category]
            );
            if (catResult.length > 0) {
                await connection.query(
                    'INSERT INTO movie_category (movie_id, category_id) VALUES (?, ?)',
                    [result.insertId, catResult[0].id]
                );
            }

            // Add episodes for series
            if (movieData.type === 'series') {
                for (let ep = 1; ep <= (movieData.episodes || 1); ep++) {
                    await connection.query(
                        `INSERT INTO episodes (movie_id, episode_number, title, video_link)
                         VALUES (?, ?, ?, ?)`,
                        [result.insertId, ep, `Tập ${ep}`, movieData.video_link]
                    );
                }
            }
        }

        console.log('\n========================================');
        console.log('✓ Database initialized successfully!');
        console.log('========================================');
        console.log('\nDefault Credentials:');
        console.log('Admin Email: admin@movieflow.com');
        console.log('Admin Password: admin123');
        console.log('\nTest User:');
        console.log('Email: user@test.com');
        console.log('Password: user123');
        console.log('========================================\n');

        await connection.end();

    } catch (error) {
        console.error('Error initializing database:', error.message);
        process.exit(1);
    }
}

// Run if called directly
if (require.main === module) {
    require('dotenv').config();
    initializeDatabase();
}

module.exports = { initializeDatabase };
