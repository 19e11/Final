require('dotenv').config()
const express = require('express')

const app = express()

let port = process.env.port || 4500

app.listen(port, () => {
    console.log(`server is running on port ${port}`)
})