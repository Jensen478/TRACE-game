import { context, redis, reddit } from '@devvit/web/server';
import { MAX_ATTEMPTS, scoreForAttempt } from '../../shared/scoring';
const userId = () => context.userId || context.username || '';
const dayKey = (date) => `trace:day:${date}`;
const playerKey = (date) => `trace:player:${date}:${userId()}`;
const lockKey = (date) => `trace:lock:${date}:${userId()}`;
const emptyState = () => ({ attemptsUsed: 0, maxAttempts: MAX_ATTEMPTS, hintsUsed: 0, completed: false, solved: false, score: 0, guesses: [] });
export async function getPlayerState(date) { const raw = await redis.get(playerKey(date)); if (!raw)
    return emptyState(); try {
    return { ...emptyState(), ...JSON.parse(raw) };
}
catch {
    return emptyState();
} }
export async function savePlayerState(date, state) { await redis.set(playerKey(date), JSON.stringify(state)); }
export async function acquireTurnLock(date) { const result = await redis.set(lockKey(date), '1', { nx: true, expiration: new Date(Date.now() + 5000) }); return result === 'OK'; }
export async function releaseTurnLock(date) { await redis.del(lockKey(date)); }
export async function getUsername() { return (await reddit.getCurrentUsername()) || context.username || 'reddit-player'; }
export async function getStreak() { const raw = await redis.get(`trace:streak:${userId()}`); return raw ? Number(raw) : 0; }
export async function markSolved(date, _attempt, score) { const existing = await redis.get(`trace:solved:${userId()}:${date}`); if (!existing) {
    await redis.set(`trace:solved:${userId()}:${date}`, String(score));
    await redis.incrBy(`trace:stats:${userId()}:solved`, 1);
    await redis.set(`trace:streak:${userId()}`, String((await getStreak()) + 1));
} await redis.zAdd(dayKey(date), { member: userId(), score }); }
export async function totalSolved() { const raw = await redis.get(`trace:stats:${userId()}:solved`); return raw ? Number(raw) : 0; }
export async function leaderboard(date) { const rows = await redis.zRange(dayKey(date), 0, 9, { by: 'rank', reverse: true }); return rows.map((row, index) => ({ rank: index + 1, username: row.member.slice(0, 18), score: Number(row.score) })); }
export { userId, scoreForAttempt };
//# sourceMappingURL=storage.js.map