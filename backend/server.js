import http from 'http'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import app from './app.js'
import { initializeSocket } from './sockett.js'
dotenv.config() 

const PORT = process.env.PORT
const server = http.createServer(app) 

initializeSocket(server)

const startServer = async () => {
	try {
	  await mongoose.connect(process.env.MONGO_URI)
	  console.log('Connected to DB')

	  server.listen(PORT, () => {
	    console.log('GharBata backend server listening on port ${PORT}')
	  })
	} catch (error) {
	  console.error('Error connecting to DB:',error.message)
	  process.exit(1)
	}
	}

startServer()
