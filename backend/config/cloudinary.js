import { v2 as cloudinary } from 'cloudinary' // Import Cloudinary SDK

// Connect and configure Cloudinary
const connectCloudinary = async () => {

    cloudinary.config({
        cloud_name:process.env.CLOUDINARY_NAME, // Cloudinary account name
        api_key:process.env.CLOUDINARY_API_KEY, // Cloudinary API key
        api_secret:process.env.CLOUDINARY_SECRET_KEY // Cloudinary secret key
    })

}

export default connectCloudinary // Export function to use in server.js