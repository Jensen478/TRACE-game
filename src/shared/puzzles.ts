import type { PublicPuzzle, Tile } from './api';

export type Puzzle = PublicPuzzle & { answers: number[]; hints: string[]; explanation: string };

const baseTiles = (answerIndices: number[], mode: Tile['symmetry']): Tile[] =>
  Array.from({ length: 25 }, (_, index) => ({
    index,
    shape: (['circle', 'square', 'triangle', 'diamond', 'hex'] as const)[(index * 3 + 1) % 5]!,
    color: (['cyan', 'orange', 'violet', 'mint', 'rose'] as const)[(index * 2 + 2) % 5]!,
    count: (((index * 2) % 3) + 1) as 1 | 2 | 3,
    symmetry: answerIndices.includes(index) ? mode : (['radial', 'mirror', 'none'] as const)[index % 3]!,
    rotation: ([0, 45, 90, 180] as const)[index % 4]!,
  }));

export const PUZZLES: Puzzle[] = [
  {
    date: '2026-12-01', difficulty: 'signal', answers: [1, 7, 13, 19],
    tiles: baseTiles([1, 7, 13, 19], 'mirror'),
    hintCount: 2,
    hints: ['Look for the tiles whose internal structure can fold across a line.', 'The four signals sit on one diagonal rhythm: every sixth tile.'],
    explanation: 'The answer quartet is the diagonal sequence of mirror-symmetric tiles: indices 1, 7, 13, and 19.',
  },
  {
    date: '2026-12-02', difficulty: 'deep scan', answers: [0, 6, 18, 24],
    tiles: baseTiles([0, 6, 18, 24], 'radial'),
    hintCount: 2,
    hints: ['The signal is balanced around the grid, not arranged as a line.', 'Each answer is radial and sits at a corner of a smaller square.'],
    explanation: 'The answers form the four corners of the inner square and are the only radial tiles in that symmetric arrangement.',
  },
  {
    date: '2026-12-03', difficulty: 'calibration', answers: [2, 8, 14, 20],
    tiles: baseTiles([2, 8, 14, 20], 'none'),
    hintCount: 2,
    hints: ['Ignore hue first. Count and position are doing the work.', 'The quartet advances by six and repeats the same count signature.'],
    explanation: 'The answers are the every-sixth sequence beginning at index 2, each carrying the same count signature.',
  },
];

export const publicPuzzle = (puzzle: Puzzle): PublicPuzzle => ({
  date: puzzle.date,
  difficulty: puzzle.difficulty,
  tiles: puzzle.tiles,
  hintCount: puzzle.hintCount,
});

export function puzzleForDate(date: string): Puzzle {
  const day = Math.max(0, Math.floor((Date.parse(`${date}T00:00:00Z`) - Date.parse('2026-12-01T00:00:00Z')) / 86_400_000));
  return PUZZLES[day % PUZZLES.length]!;
}

export function validatePuzzle(puzzle: Puzzle): string[] {
  const errors: string[] = [];
  const unique = new Set(puzzle.answers);
  if (puzzle.tiles.length !== 25) errors.push('puzzle must contain 25 tiles');
  if (puzzle.answers.length !== 4 || unique.size !== 4) errors.push('puzzle must contain four unique answers');
  if ([...unique].some((index) => index < 0 || index >= 25)) errors.push('answer index out of bounds');
  if (puzzle.hints.length !== 2 || puzzle.hints.some((hint) => !hint.trim())) errors.push('puzzle must contain two hints');
  if (!puzzle.explanation.trim()) errors.push('puzzle explanation is required');
  return errors;
}

export function validateAllPuzzles(): void {
  for (const puzzle of PUZZLES) {
    const errors = validatePuzzle(puzzle);
    if (errors.length) throw new Error(`${puzzle.date}: ${errors.join(', ')}`);
  }
}
