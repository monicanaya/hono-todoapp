import { serve } from '@hono/node-server'
import { Hono } from 'hono'

import { todoRouter } from './modules/todos/router.js'
import { reviewRouter } from './modules/reviews/router.js'
import { productsRouter} from './modules/products/router.js'

const app = new Hono()
  .route("/products", productsRouter)
  .route("/reviews", reviewRouter)
  .route("/todos", todoRouter)

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running very fast on http://localhost:${info.port}`)
})