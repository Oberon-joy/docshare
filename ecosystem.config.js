// PM2 Ecosystem Config
// Sử dụng để chạy ứng dụng on production
// Cài: npm install -g pm2
// Chạy: pm2 start ecosystem.config.js
// Monitor: pm2 monit

module.exports = {
  apps: [
    {
      name: 'movieflow',
      script: './server.js',
      
      // Environment
      env: {
        NODE_ENV: 'development',
        PORT: 5000,
        DB_HOST: 'localhost',
        DB_USER: 'root',
        DB_PASSWORD: '',
        DB_NAME: 'movie_db'
      },
      
      // Production Environment
      env_production: {
        NODE_ENV: 'production',
        PORT: 5000,
        DB_HOST: 'your-production-db-host',
        DB_USER: 'db-user',
        DB_PASSWORD: 'db-password',
        DB_NAME: 'movie_db'
      },
      
      // Instances & Clustering
      instances: 'max',  // Use all CPU cores
      exec_mode: 'cluster',
      
      // Watch & Restart
      watch: ['server.js', 'src/'],
      ignore_watch: ['node_modules', 'public'],
      watch_delay: 1000,
      
      // Restart Policy
      max_memory_restart: '500M',
      
      // Logs
      error_file: './logs/error.log',
      out_file: './logs/out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      
      // Auto Start
      autorestart: true,
      max_restarts: 10,
      min_uptime: '10s'
    }
  ],
  
  // Deploy Configuration (optional)
  deploy: {
    production: {
      user: 'ubuntu',
      host: 'your-server-ip',
      key: '~/.ssh/id_rsa',
      ref: 'origin/main',
      repo: 'https://github.com/yourusername/movieflow.git',
      path: '/var/www/movieflow',
      'post-deploy': 'npm install && npm run db:init && pm2 reload ecosystem.config.js --env production'
    }
  }
};
