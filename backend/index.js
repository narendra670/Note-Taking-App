import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import cors from 'cors'
import noteRoutes from './routes/note.route.js'
import { dbConnection } from './databse/dbConnection.js'

const app = express()
dotenv.config()
const port = process.env.PORT || 4002

// Database Connection Code
dbConnection();

// Routing Middleware
app.use(express.json())
app.use(cors())
app.use("/api/v1/noteapp", noteRoutes)

app.listen(port, () => {
  console.log(`Server is running on ${port}`)
})
