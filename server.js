require('dotenv').config()
const express = require('express')
const authRoutes = require('./src/routes/auth.routes')
const connectDB = require('./src/config/db')

const app = express()

app.use(express.json())

connectDB()

app.use('/api/auth', authRoutes)

let port = process.env.port || 4500

app.listen(port, () => {
    console.log(`server is running on port ${port}`)
})