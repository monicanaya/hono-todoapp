import { Hono } from 'hono'

export const reviewRouter = new Hono();

reviewRouter.get('/', (c) => {
    return c.text('Aloha from reviews')
})
