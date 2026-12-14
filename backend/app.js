import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import session from 'express-session'
import passport from 'passport'
import dotenv from 'dotenv'
import './passportConfig.js'
import TokenStore from './models/RefreshToken.js'
import Technician from './models/technician.js'
import { generateAccessToken, generateRefreshToken } from './utils/tokengenerator.js'

dotenv.config()

const app = express()
app.set('trust proxy', 1)

// Application health check
app.get('/health', (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1

  res.status(dbConnected ? 200 : 503).json({
    status: dbConnected ? 'healthy' : 'unhealthy',
    application: 'GharBata',
    database: dbConnected ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString()
  })
})

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production', // set to true if HTTPS
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  }
}))

// Middleware to store userType from query param in session
app.use((req, res, next) => {
  if (req.query.userType) {
    req.session.userType = req.query.userType
  }
  next()
})

app.use(passport.initialize())
app.use(passport.session())

import authRoutes from './routes/Login.js'
import clientRoutes from './routes/clientRoutes.js'
import technicianRoutes from './routes/technicianRoutes.js'
import boookingroutes from './controllers/bookingController.js'
import messageRoutes from './routes/messageRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import khaltiRoutes from './routes/khaltiRoutes.js'


app.use('/api/auth', authRoutes)

app.use('/api/clients', clientRoutes)
app.use('/api/technicians', technicianRoutes)
app.use('/api/bookings', boookingroutes)
app.use('/api/chats', messageRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/payment', khaltiRoutes)


app.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }))

// Google OAuth callback
app.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login', session: false }),
  async (req, res) => {

    const user = req.user

    const technician = await Technician.findOne({ user: user._id })

    if (technician) {
      if (technician.is_banned) {

        const now = new Date()

        if (technician.ban_severity === 'temporary' && technician.ban_end_date && technician.ban_end_date <= now) {

          technician.is_banned = false
          technician.unbanned_at = now
          technician.unban_reason = 'Temporary ban expired automatically on login'
          technician.ban_end_date = null
          await technician.save()
          console.log(`Technician ${user.username} unbanned automatically on login.`)

        } else {

          return res.status(403).send('Access denied. Technician is banned.')
        }
      }
    }

    const AccessToken = generateAccessToken(user)
    const RefreshToken = generateRefreshToken(user)

    // Save refresh token in DB
    const tokenStoree = new TokenStore({
      username: user.username,
      RefreshToken
    })
    await tokenStoree.save()

    const userId = user._id.toString()
    res.cookie('UserId', userId, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'Lax' })

    // Set tokens as httpOnly cookies
    res.cookie('accessToken', AccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Lax',
      maxAge: 30 * 60 * 1000, // 30 minutes
    })

    res.cookie('refreshToken', RefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    })

    // Redirect to frontend with minimal user info (no tokens in URL)
    res.redirect(`${process.env.FRONTEND_URL}/oauth-success?user=${encodeURIComponent(JSON.stringify({
      id: user._id,
      username: user.username,
      userType: user.userType,
      fname: user.fname,
      lname: user.lname,
      isProfileComplete: user.isProfileComplete,
    }))}`)
  })

app.get('/reverse-geocode', async (req, res) => {
  const { lat, lon } = req.query

  if (!lat || !lon) {
    return res.status(400).json({ error: 'Missing lat or lon query params' })
  }

  const ORS_API_KEY = process.env.ORS_API_KEY

  if(!ORS_API_KEY){
    console.error('ORS_API_KEY is not configured')
    return res.status(500).json({error: 'Geocoding service is not configured'})
  }
  const url = new URL('https://api.heigit.org/pelias/v1/reverse')
  url.searchParams.set('api_key',ORS_API_KEY)
  url.searchParams.set('point.lat',lat)
  url.searchParams.set('point.lon',lon)
  try {
const response = await fetch(url)
const rawText = await response.text()

if (!response.ok) {
  console.error(
    'ORS reverse geocoding failed:',
    response.status,
    response.headers.get('content-type'),
    rawText.slice(0, 300)
  )

  return res.status(502).json({
    error: 'Geocoding service request failed'
  })
}

let data

try {
  data = JSON.parse(rawText)
} catch (error) {
  console.error(
    'ORS returned invalid JSON:',
    response.headers.get('content-type'),
    rawText.slice(0, 300)
  )

  return res.status(502).json({
    error: 'Invalid response from geocoding service'
  })
}


    if (!data.features || data.features.length === 0) {
      return res.status(404).json({ error: 'No address found' })
    }

    const feature = data.features[0]
    const display_name = feature.properties.name
    console.log(display_name)

    res.json({
      lat,
      lon,
      display_name,
      raw: feature
    })
  } catch (err) {
    console.error('Reverse geocode error:', err)
    res.status(500).json({ error: 'Failed to fetch from ORS' })
  }
})

app.get('/geocode', async (req, res) => {
  const locationName = req.query.q

  if (!locationName) {
    return res.status(400).json({ error: "Missing required query param 'q'" })
  }

  const ORS_API_KEY = process.env.ORS_API_KEY

  if (!ORS_API_KEY) {
    console.error('ORS_API_KEY is not configured')
    return res.status(500).json({ error: 'Geocoding service is not configured' })
  }

  const url = new URL('https://api.openrouteservice.org/geocode/search')
  url.searchParams.set('api_key',ORS_API_KEY)
  url.searchParams.set('text',locationName)
  url.searchParams.set('size','1')

  try {
    const response = await fetch(url)
    const data = await response.json()

    if (!response.ok) {
      console.error('ORS geocoding request failed:', response.status)
      return res.status(502).json({ error: 'Geocoding service request failed' })
    }

    if (!data.features || data.features.length === 0) {
      return res.status(404).json({ error: 'No results found' })
    }

    const feature = data.features[0]
    const [lon, lat] = feature.geometry.coordinates
    const display_name = feature.properties.label

    res.json({ lat, lon, display_name })
  } catch (err) {
    console.error('Geocoding error:', err)
    res.status(500).json({ error: 'Failed to fetch from ORS' })
  }
})

app.post('/directions', async (req,res) => {
	const ORS_API_KEY = process.env.ORS_API_KEY
	if (!ORS_API_KEY) {
	  console.error('ORS_API_KEY  is not configured')
	  return res.status(500).json({
	    error: 'Directions service is not configured'
	})
	}
	const {coordinates} = req.body
	if (!Array.isArray(coordinates) || coordinates.length !== 2) {
	  return res.status(400).json({
		error: 'Two coordinates are required'
	})
	}

	try {
	const response = await fetch(
	'https://api.heigit.org/openrouteservice/v2/directions/driving-car/geojson',
	{
	method : 'POST',
	headers: {
	  Authorization: ORS_API_KEY,
	  'Content-Type' : 'application/json'
	},
	body: JSON.stringify({coordinates})
	}
	)

	const rawText = await response.text()

	if (!response.ok) {
	  console.error('ORS directions request failed',response.status,rawText.slice(0,300))
	  return res.status(502).json({
		error: 'Directions service request failed',
    status: response.status
	})
	}
  const data = JSON.parse(rawText)
	res.json(data)
	} catch (err) {
	console.error('Directions error:',err)
	res.status(500).json({
	error: 'Failed to fetch directions'
	})
	}
	})
export default app
