import test from 'node:test';
import assert from 'node:assert/strict';
import { PUZZLES, validateAllPuzzles, validatePuzzle } from './puzzles.ts';
import { scoreForAttempt, validateSelection } from './scoring.ts';
test('curated puzzles validate with four unique in-bounds answers and two hints', () => { validateAllPuzzles(); assert.equal(validatePuzzle(PUZZLES[0]).length, 0); });
test('score curve is server-side and unsolved is zero', () => { assert.deepEqual([1, 2, 3, 4, 5].map(scoreForAttempt), [100, 85, 70, 55, 40]); assert.equal(scoreForAttempt(6), 0); });
test('selection requires four distinct in-bounds indices', () => { assert.deepEqual(validateSelection([0, 1, 2, 3]), [0, 1, 2, 3]); assert.throws(() => validateSelection([0, 1, 2])); assert.throws(() => validateSelection([0, 1, 2, 2])); assert.throws(() => validateSelection([0, 1, 2, 25])); });
//# sourceMappingURL=scoring.test.js.map