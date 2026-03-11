import { Hono } from 'hono'

export const productsRouter = new Hono();

productsRouter.get('/', (c) => {
    return c.text ('Holla from products')
})