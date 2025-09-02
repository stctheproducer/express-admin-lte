import { type Edge } from 'edge.js'

declare module 'express-serve-static-core' {
  interface Response {
    view: ReturnType<Edge['createRenderer']>
  }

  interface Request {
    session?: {
      flash?: { message: string; type: string }
      errors?: { [key: string]: string[] }
      old?: { [key: string]: any }
    }
  }
}

declare module 'express-session' {
  interface SessionData {
    flash?: { message: string; type: string }
    errors?: { [key: string]: string[] }
    old?: { [key: string]: any }
  }
}
