export type Tile = {
    index: number;
    shape: 'circle' | 'square' | 'triangle' | 'diamond' | 'hex';
    color: 'cyan' | 'orange' | 'violet' | 'mint' | 'rose';
    count: 1 | 2 | 3;
    symmetry: 'radial' | 'mirror' | 'none';
    rotation: 0 | 45 | 90 | 180;
};
export type PublicPuzzle = {
    date: string;
    difficulty: 'calibration' | 'signal' | 'deep scan';
    tiles: Tile[];
    hintCount: number;
};
export type PlayerState = {
    attemptsUsed: number;
    maxAttempts: 5;
    hintsUsed: number;
    completed: boolean;
    solved: boolean;
    score: number;
    correctCount?: number;
};
export type LeaderboardEntry = {
    rank: number;
    username: string;
    score: number;
};
export type InitResponse = {
    type: 'init';
    username: string;
    puzzle: PublicPuzzle;
    player: PlayerState;
    streak: number;
    totalSolved: number;
    leaderboard: LeaderboardEntry[];
};
export type GuessResponse = {
    type: 'guess';
    correctCount: number;
    attemptsUsed: number;
    remainingAttempts: number;
    completed: boolean;
    solved: boolean;
    score: number;
    explanation?: string;
};
export type HintResponse = {
    type: 'hint';
    hint: string;
    hintsUsed: number;
    remainingHints: number;
};
export type ErrorResponse = {
    status: 'error';
    message: string;
};
