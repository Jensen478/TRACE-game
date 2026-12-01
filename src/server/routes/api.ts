import { Hono } from 'hono';
import type { Context } from 'hono';
import { context } from '@devvit/web/server';
import { puzzleForDate, publicPuzzle } from '../../shared/puzzles';
import { scoreForAttempt, validateSelection } from '../../shared/scoring';
import type { ErrorResponse, GuessResponse, HintResponse, InitResponse } from '../../shared/api';
import { acquireTurnLock, getPlayerState, getStreak, getUsername, leaderboard, markSolved, releaseTurnLock, savePlayerState, totalSolved, type StoredState } from '../core/storage';

export const api = new Hono();
const utcDate = () => new Date().toISOString().slice(0, 10);
const fail = (c: Context, message: string, status: 400 | 401 | 409 = 400) => c.json<ErrorResponse>({ status: 'error', message }, status);
const requireIdentity = () => Boolean(context.userId || context.username);

api.get('/init', async (c) => {
  if (!requireIdentity()) return fail(c, 'A logged-in Reddit identity is required.', 401);
  const date = utcDate();
  const puzzle = puzzleForDate(date);
  const state = await getPlayerState(date);
  return c.json<InitResponse>({ type: 'init', username: await getUsername(), puzzle: publicPuzzle(puzzle), player: state, streak: await getStreak(), totalSolved: await totalSolved(), leaderboard: await leaderboard(date) });
});

api.post('/guess', async (c) => {
  if (!requireIdentity()) return fail(c, 'A logged-in Reddit identity is required.', 401);
  const date = utcDate();
  if (!(await acquireTurnLock(date))) return fail(c, 'Your previous trace is still being recorded. Try again in a moment.', 409);
  try {
    const puzzle = puzzleForDate(date);
    const state = await getPlayerState(date);
    if (state.completed) return fail(c, 'This daily challenge is already complete.', 409);
    if (state.attemptsUsed >= 5) return fail(c, 'No attempts remain today.', 409);
    const body = await c.req.json<{ selection?: unknown }>();
    const selection = validateSelection(body.selection);
    const signature = [...selection].sort((a, b) => a - b).join(',');
    if (state.guesses.includes(signature)) return fail(c, 'That exact trace was already submitted.', 409);
    const correctCount = selection.filter((index) => puzzle.answers.includes(index)).length;
    const attemptsUsed = state.attemptsUsed + 1;
    const solved = correctCount === 4;
    const completed = solved || attemptsUsed >= 5;
    const score = solved ? scoreForAttempt(attemptsUsed) : 0;
    const next: StoredState = { ...state, attemptsUsed, completed, solved, score, correctCount, guesses: [...state.guesses, signature], ...(completed ? { completedAt: new Date().toISOString() } : {}) };
    await savePlayerState(date, next);
    if (solved) await markSolved(date, attemptsUsed, score);
    const response: GuessResponse = { type: 'guess', correctCount, attemptsUsed, remainingAttempts: 5 - attemptsUsed, completed, solved, score, ...(completed ? { explanation: puzzle.explanation } : {}) };
    return c.json(response);
  } catch (error) {
    return fail(c, error instanceof Error ? error.message : 'Invalid guess.');
  } finally {
    await releaseTurnLock(date);
  }
});

api.post('/hint', async (c) => {
  const date = utcDate();
  const puzzle = puzzleForDate(date);
  const state = await getPlayerState(date);
  if (state.completed) return fail(c, 'Hints are closed after completion.', 409);
  if (state.hintsUsed >= 2) return fail(c, 'No hints remain today.', 409);
  const hintsUsed = state.hintsUsed + 1;
  await savePlayerState(date, { ...state, hintsUsed });
  const response: HintResponse = { type: 'hint', hint: puzzle.hints[hintsUsed - 1]!, hintsUsed, remainingHints: 2 - hintsUsed };
  return c.json(response);
});

api.get('/stats', async (c) => c.json({ streak: await getStreak(), totalSolved: await totalSolved() }));
api.get('/leaderboard', async (c) => c.json({ date: utcDate(), leaderboard: await leaderboard(utcDate()) }));
