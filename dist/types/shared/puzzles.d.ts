import type { PublicPuzzle } from './api';
export type Puzzle = PublicPuzzle & {
    answers: number[];
    hints: string[];
    explanation: string;
};
export declare const PUZZLES: Puzzle[];
export declare const publicPuzzle: (puzzle: Puzzle) => PublicPuzzle;
export declare function puzzleForDate(date: string): Puzzle;
export declare function validatePuzzle(puzzle: Puzzle): string[];
export declare function validateAllPuzzles(): void;
