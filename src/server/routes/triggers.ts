import { Hono } from 'hono';
import type { OnAppInstallRequest, TriggerResponse } from '@devvit/web/shared';
import { context } from '@devvit/web/server';
import { createPost } from '../core/post';
export const triggers = new Hono();
triggers.post('/on-app-install', async (c) => { try { const post = await createPost(); const input = await c.req.json<OnAppInstallRequest>(); return c.json<TriggerResponse>({ status: 'success', message: `TRACE post ${post.id} created in ${context.subredditName} (${input.type}).` }); } catch { return c.json<TriggerResponse>({ status: 'error', message: 'Could not create TRACE post.' }, 400); } });
