import { env } from './config/env.js'
import app from './app.js'

const port = env.PORT

// --- Start Server ---
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
  console.log(`Environment: ${env.NODE_ENV}`)
})
