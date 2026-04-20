const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config({ path: './.env' })
console.log("ENV:", process.env.MONGO_URI)

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))

app.listen(5000,()=>{
 console.log("Server running on port 5000")
})
const auth = require('./routes/auth')
const product = require('./routes/product')

app.use('/auth',auth)
app.use('/product', product)
console.log("ENV:", process.env.MONGO_URI)