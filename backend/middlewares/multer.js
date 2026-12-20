
import multer from 'multer' 

// Set file storage settings
const storage = multer.diskStorage({
    filename: function(req, file, callback) {
        callback(null, file.originalname) // Keep original file name
    }
})

const upload = multer({ storage }) // Create multer upload

export default upload // Export upload
