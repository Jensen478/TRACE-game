import { context, redis, reddit } from '@devvit/web/server';
import type { LeaderboardEntry, PlayerState } from '../../shared/api';
import { MAX_ATTEMPTS, scoreForAttempt } from '../../shared/scoring';

const userId = () => context.userId || context.username || '';
const dayKey = (date: string) => `trace:day:${date}`;
const playerKey = (date: string) => `trace:player:${date}:${userId()}`;
const lockKey = (date: string) => `trace:lock:${date}:${userId()}`;

export type StoredState = PlayerState & { guesses: string[]; completedAt?: string };
const emptyState = (): StoredState => ({ attemptsUsed: 0, maxAttempts: MAX_ATTEMPTS, hintsUsed: 0, completed: false, solved: false, score: 0, guesses: [] });

export async function getPlayerState(date: string): Promise<StoredState> { const raw = await redis.get(playerKey(date)); if (!raw) return emptyState(); try { return { ...emptyState(), ...JSON.parse(raw) } as StoredState; } catch { return emptyState(); } }
export async function savePlayerState(date: string, state: StoredState): Promise<void> { await redis.set(playerKey(date), JSON.stringify(state)); }
export async function acquireTurnLock(date: string): Promise<boolean> { const result = await redis.set(lockKey(date), '1', { nx: true, expiration: new Date(Date.now() + 5000) }); return result === 'OK'; }
export async function releaseTurnLock(date: string): Promise<void> { await redis.del(lockKey(date)); }
export async function getUsername(): Promise<string> { return (await reddit.getCurrentUsername()) || context.username || 'reddit-player'; }
export async function getStreak(): Promise<number> { const raw = await redis.get(`trace:streak:${userId()}`); return raw ? Number(raw) : 0; }
export async function markSolved(date: string, _attempt: number, score: number): Promise<void> { const existing = await redis.get(`trace:solved:${userId()}:${date}`); if (!existing) { await redis.set(`trace:solved:${userId()}:${date}`, String(score)); await redis.incrBy(`trace:stats:${userId()}:solved`, 1); await redis.set(`trace:streak:${userId()}`, String((await getStreak()) + 1)); } await redis.zAdd(dayKey(date), { member: userId(), score }); }
export async function totalSolved(): Promise<number> { const raw = await redis.get(`trace:stats:${userId()}:solved`); return raw ? Number(raw) : 0; }
export async function leaderboard(date: string): Promise<LeaderboardEntry[]> { const rows = await redis.zRange(dayKey(date), 0, 9, { by: 'rank', reverse: true }); return rows.map((row, index) => ({ rank: index + 1, username: row.member.slice(0, 18), score: Number(row.score) })); }
export { userId, scoreForAttempt };
