const express = require("express")
const dotenv = require("dotenv").config()
const dbConnect = require("./config/dbConnect")
const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
dbConnect()

const app = express()


// Middleware
app.use(express.json())

// Routes
app.use("/api/auth",authRoutes)
app.use("/api/users",userRoutes)

// Start the server 
const PORT = process.env.PORT || 5002

app.listen(PORT,()=>{
  console.log(`server is running at ${PORT}`)
})