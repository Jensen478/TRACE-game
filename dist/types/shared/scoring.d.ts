export declare const SCORE_BY_ATTEMPT: readonly [100, 85, 70, 55, 40];
export declare const MAX_ATTEMPTS = 5;
export declare function scoreForAttempt(attempt: number): number;
export declare function validateSelection(selection: unknown): number[];
