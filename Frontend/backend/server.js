const express = require('express')
const mongoose = require('mongoose')
const session = require('express-session')
const MongoStore = require('connect-mongo')
const dotenv = require('dotenv')
const cors = require('cors')

dotenv.config()

const authRoutes = require('./routes/auth')
const taskRoutes = require('./routes/tasks')

const app = express()
app.use(express.json())

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173'

app.use(cors({ origin: FRONTEND_URL, credentials: true }))

const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/taskmanager'
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error', err))

const sessionSecret = process.env.SESSION_SECRET || 'change_this'

const isProd = process.env.NODE_ENV === 'production'

app.use(session({
  name: 'sid',
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: mongoUri }),
  cookie: {
    httpOnly: true,
    secure: isProd, // secure cookies in production (requires HTTPS)
    sameSite: isProd ? 'none' : 'lax', // allow dev flows on localhost
    maxAge: 1000 * 60 * 60 * 24 // 1 day
  }
}))

app.use('/api/auth', authRoutes)
app.use('/api/tasks', taskRoutes)

app.get('/', (req, res) => res.send({ status: 'ok' }))

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
