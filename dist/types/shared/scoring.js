export const SCORE_BY_ATTEMPT = [100, 85, 70, 55, 40];
export const MAX_ATTEMPTS = 5;
export function scoreForAttempt(attempt) {
    return attempt >= 1 && attempt <= SCORE_BY_ATTEMPT.length ? SCORE_BY_ATTEMPT[attempt - 1] : 0;
}
export function validateSelection(selection) {
    if (!Array.isArray(selection) || selection.length !== 4)
        throw new Error('Select exactly four tiles.');
    const indices = selection.map((value) => {
        if (!Number.isInteger(value) || value < 0 || value >= 25)
            throw new Error('Tile selection is invalid.');
        return value;
    });
    if (new Set(indices).size !== 4)
        throw new Error('Tiles must be distinct.');
    return indices;
}
//# sourceMappingURL=scoring.js.map