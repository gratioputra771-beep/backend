const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'absensi_sekolah',
  waitForConnections: true,
  connectionLimit: 20,
  queueLimit: 0,
  charset: 'utf8mb4',
  timezone: '+07:00',
  typeCast: function(field, next) {
    if (field.type === 'TINY' && field.length === 1) {
      return field.string() === '1';
    }
    return next();
  }
});

// Test connection
pool.getConnection()
  .then(conn => {
    console.log('✅ Database MySQL terhubung');
    conn.release();
  })
  .catch(err => {
    console.error('❌ Gagal konek database:', err.message);
    process.exit(1);
  });

module.exports = pool;
