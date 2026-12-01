import { Hono } from 'hono';
import { context } from '@devvit/web/server';
import { createPost } from '../core/post';
export const menu = new Hono();
menu.post('/post-create', async (c) => { try {
    const post = await createPost();
    return c.json({ navigateTo: `https://reddit.com/r/${context.subredditName}/comments/${post.id}` });
}
catch {
    return c.json({ showToast: 'Could not create TRACE post.' }, 400);
} });
//# sourceMappingURL=menu.js.map