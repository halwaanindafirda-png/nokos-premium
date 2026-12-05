
import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

// Halaman status API
app.get('/', (req, res) => {
  res.json({
    success: true,
    name: 'NOKOS PREMIUM',
    status: 'Backend aktif',
    version: '1.0.0'
  })
})

// Katalog negara
app.get('/api/countries', (req, res) => {
  res.json({
    success: true,
    countries: []
  })
})

// Katalog layanan
app.get('/api/services', (req, res) => {
  res.json({
    success: true,
    services: []
  })
})

// Status backend
app.get('/api/status', (req, res) => {
  res.json({
    success: true,
    message: 'NOKOS PREMIUM API aktif'
  })
})

app.listen(PORT, () => {
  console.log(`NOKOS PREMIUM berjalan di port ${PORT}`)
})
