const express = require("express")
const dotenv = require("dotenv").config()
const dbConnect = require("./config/dbConnect")
dbConnect()

const app = express()


// Middleware
app.use(express.json())

// Routes


// Start the server
const PORT = process.env.PORT || 5002

app.listen(PORT,()=>{
  console.log(`server is running at ${PORT}`)
})