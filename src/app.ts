import express from 'express'
import { join } from 'node:path'
import session from 'express-session'
import { env } from './config/env.js'
import edge from './config/edge.js'
import userRoutes from './routes/user_routes.js'
import morgan from 'morgan'
import { fileURLToPath } from 'node:url'

const app = express()

// --- Express Middleware ---
app.use(morgan(env.NODE_ENV === 'development' ? 'dev' : 'tiny'))

app.use(
  session({
    secret: env.SESSION_SECRET, // Use a strong, unique secret
    resave: false,
    saveUninitialized: true,
    cookie: { secure: env.NODE_ENV === 'production' }, // Use secure cookies in production
  })
)
app.use(express.json()) // Parse JSON request bodies
app.use(express.urlencoded({ extended: true })) // Parse URL-encoded request bodies

// **** FrontEnd Content **** //

// Set views directory (html)
// const viewsDir = path.join(__dirname, 'views');
// app.set('views', viewsDir);

// Set static directory (js and css).
const publicDir = join(fileURLToPath(import.meta.url), '../public')
app.use(express.static(publicDir))

// --- EdgeJS Templating Setup ---
// app.set('view engine', 'edge') // Set Edge as the view engine
app.use(function (req, res, next) {
  res.view = edge.createRenderer()
  res.view.share({
    url: req.url,
  })
  next()
})

// --- Security Enhancements (Basic) ---
// For a more comprehensive setup, consider 'helmet' package
// app.use(helmet()); // Sets various HTTP headers for security

app.use('/users', userRoutes)

app.get('/', async (_req, res) => {
  const html = await res.view.render('pages/dashboard') // Render our initial dashboard page
  console.log('HTML content:', html)

  res.send(html)
})

// --- Error Handling Middleware ---
app.use(
  async (err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error(err.stack)
    const data = {
      message: 'Something went wrong!',
      error: err.message,
    }
    // const html = await res.view.render('pages/error', {
    // 	message: 'Something went wrong!',
    // 	error: err.message,
    // })
    res.status(500).send(data)
  }
)

export default app
