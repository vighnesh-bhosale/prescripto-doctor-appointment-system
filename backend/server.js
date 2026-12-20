import express from 'express'
import cors from 'cors'   // Allows frontend and backend to communicate
import 'dotenv/config'  // Loads environment variables from .env file
import connectDb from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import adminRouter from './routes/adminRoute.js'

// app config
const app = express()    // Creates Express application 
const port = process.env.PORT || 3000 
connectDb()
connectCloudinary()


// middlewares
app.use(express.json())    // Reads JSON data sent by frontend
app.use(cors())   // Allows cross-origin requests



{/*-------Admin API routes-------  */}
app.use('/api/admin', adminRouter)      //(/api/admin is Common starting path for admin APIs.)


// api endpoints
app.get('/', (req, res) => { // Handles GET request on home URL
    res.send('API WORKING') // Sends response to the browser
})

// server listening
app.listen(port, () => console.log("Server Started on port", port)) // Starts backend server on specified port