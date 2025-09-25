// backend/app.js
const express = require('express')
const cors = require('cors')
const db = require('./config/database.js') // import koneksi

const app = express()
app.use(cors())
app.use(express.json())

// Route untuk cek data
app.get('/produk', (req, res) => {
  const sql = 'SELECT * FROM `data sugar cheker`'
  db.query(sql, (err, results) => {
    if (err) {
      console.error('❌ Query error:', err)
      return res.status(500).json({ error: 'Database query failed' })
    }
    res.json(results)
  })
})

// Jalankan server
const PORT = 3000
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})
