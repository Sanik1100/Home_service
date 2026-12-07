import multer from 'multer'
import {Readable} from 'stream'
import cloudinary from '../Cloudinary.js'


const storage = multer.memoryStorage()

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB maximum
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png']

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true)
    }else{
      cb(new Error('Only JPG, JPEG, and PNG images are allowed'))
    }
  },
})

const uploadParser = (req, res, next) => {
  upload.single('profilePic')(req,res,async (err) => {
    if(err) return next(err)
      if(!req.file) return next()

    try {
      const result = await new Promise((resolve,reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'profile_pics'},
          (error,result) => {
            if (error) reject(error)
              else resolve(result)
          }
        )

        Readable.from(req.file.buffer).pipe(stream)
      })

      req.file.path = result.secure_url
      req.file.filename = result.public_id

      next()
    } catch (error) {
      next(error)
    }
  })
}

export default uploadParser
