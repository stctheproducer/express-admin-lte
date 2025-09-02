import { Edge } from 'edge.js'
import { env } from './env.js'

const edge = Edge.create({
  cache: env.NODE_ENV === 'production',
})
edge.mount(new URL('../views', import.meta.url))

edge.global('isEmpty', (items: Array<any>) => {
  return items.length === 0
})

edge.global('isNotEmpty', (items: Array<any>) => {
  return items.length > 0
})

export default edge
