import type { LeaderboardEntry, PlayerState } from '../../shared/api';
import { scoreForAttempt } from '../../shared/scoring';
declare const userId: () => string;
export type StoredState = PlayerState & {
    guesses: string[];
    completedAt?: string;
};
export declare function getPlayerState(date: string): Promise<StoredState>;
export declare function savePlayerState(date: string, state: StoredState): Promise<void>;
export declare function acquireTurnLock(date: string): Promise<boolean>;
export declare function releaseTurnLock(date: string): Promise<void>;
export declare function getUsername(): Promise<string>;
export declare function getStreak(): Promise<number>;
export declare function markSolved(date: string, _attempt: number, score: number): Promise<void>;
export declare function totalSolved(): Promise<number>;
export declare function leaderboard(date: string): Promise<LeaderboardEntry[]>;
export { userId, scoreForAttempt };
