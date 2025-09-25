// backend/config/db.js
const mysql = require('mysql2')

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // isi password MySQL kamu kalau ada
  database: 'databasesugar' // ganti sesuai nama database kamu
})

db.connect(err => {
  if (err) {
    console.error('❌ Database connection failed:', err.message)
    return
  }
  console.log('✅ Database connected successfully!')
})

module.exports = db
