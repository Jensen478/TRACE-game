import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/* eslint-disable react-refresh/only-export-components */
import './index.css';
import { StrictMode, useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
const api = async (path, init) => { const res = await fetch(path, { headers: { 'Content-Type': 'application/json' }, ...init }); const data = await res.json(); if (!res.ok)
    throw new Error(data.message ?? `Request failed (${res.status})`); return data; };
const TileView = ({ tile, selected, order, onClick }) => _jsxs("button", { className: `tile ${selected ? 'selected order' : ''}`, "data-order": order, "aria-label": `Tile ${tile.index + 1}, ${tile.color} ${tile.shape}, count ${tile.count}`, "aria-pressed": selected, onClick: onClick, children: [_jsx("span", { className: `glyph ${tile.shape} ${tile.color}`, style: { transform: tile.shape === 'diamond' ? `rotate(${tile.rotation}deg) scale(.72)` : `rotate(${tile.rotation}deg)` } }), _jsxs("span", { className: "count", children: [tile.count, " / ", tile.symmetry] })] });
const Leaderboard = ({ rows }) => _jsxs("div", { className: "leaderboard", children: [_jsx("div", { className: "eyebrow", children: "DAILY SIGNAL BOARD" }), rows.length ? rows.map((row) => _jsxs("div", { className: "leader-row", children: [_jsxs("span", { children: ["#", row.rank, " \u00A0 ", row.username] }), _jsx("strong", { children: row.score })] }, `${row.rank}-${row.username}`)) : _jsx("div", { className: "leader-row", children: "No solved traces yet. Be first." })] });
function Game() {
    const [state, setState] = useState(null);
    const [selected, setSelected] = useState([]);
    const [feedback, setFeedback] = useState(null);
    const [hints, setHints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const load = async () => { try {
        setLoading(true);
        setError('');
        const data = await api('/api/init');
        setState(data);
        setHints([]);
        setFeedback(null);
        setSelected([]);
    }
    catch (e) {
        setError(e instanceof Error ? e.message : 'Could not load today’s trace.');
    }
    finally {
        setLoading(false);
    } };
    // The initial fetch synchronizes the webview with the server-authoritative daily state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    useEffect(() => { void load(); }, []);
    const orders = useMemo(() => new Map(selected.map((index, order) => [index, order + 1])), [selected]);
    if (loading)
        return _jsx("main", { className: "app-shell", children: _jsx("div", { className: "panel", children: _jsxs("div", { className: "instrument", children: [_jsx("div", { className: "eyebrow", children: "SYNCING DAILY SIGNAL\u2026" }), _jsx("h1", { children: "Loading TRACE" }), _jsx("p", { className: "lede", children: "Checking today's grid and your saved progress." })] }) }) });
    if (error || !state)
        return _jsx("main", { className: "app-shell", children: _jsx("div", { className: "panel", children: _jsxs("div", { className: "instrument", children: [_jsx("div", { className: "kicker", children: "SIGNAL LOST" }), _jsx("h1", { children: "Could not open the grid." }), _jsx("p", { className: "lede", children: error || 'An unknown error occurred.' }), _jsx("button", { className: "button primary", onClick: () => void load(), children: "Retry connection" })] }) }) });
    const { puzzle, player } = state;
    const finished = player.completed || feedback?.completed;
    const submit = async () => { try {
        const result = await api('/api/guess', { method: 'POST', body: JSON.stringify({ selection: selected }) });
        setFeedback(result);
        setSelected([]);
        setState((old) => old ? ({ ...old, player: { ...old.player, attemptsUsed: result.attemptsUsed, completed: result.completed, solved: result.solved, score: result.score, correctCount: result.correctCount } }) : old);
    }
    catch (e) {
        setError(e instanceof Error ? e.message : 'Could not submit that trace.');
    } };
    const requestHint = async () => { try {
        const result = await api('/api/hint', { method: 'POST' });
        setHints((old) => [...old, result.hint]);
        setState((old) => old ? ({ ...old, player: { ...old.player, hintsUsed: result.hintsUsed } }) : old);
    }
    catch (e) {
        setError(e instanceof Error ? e.message : 'Hint unavailable.');
    } };
    return _jsx("main", { className: "app-shell", children: _jsxs("div", { className: "panel", children: [_jsxs("header", { className: "topbar", children: [_jsxs("div", { children: [_jsxs("div", { className: "brand", children: [_jsxs("div", { className: "mark", children: [_jsx("span", {}), _jsx("span", {}), _jsx("span", {}), _jsx("span", {})] }), _jsx("span", { className: "wordmark", children: "TRACE" })] }), _jsxs("div", { className: "kicker", style: { marginTop: 24 }, children: ["DAILY GRID / ", puzzle.date] }), _jsx("h1", { children: "Find the hidden pattern." }), _jsx("p", { className: "lede", children: "Select the four tiles that share a rule. The grid will tell you how close you are, never which ones." })] }), _jsxs("div", { className: "stat-strip", children: [_jsxs("div", { className: "stat", children: [_jsx("span", { className: "eyebrow", children: "STREAK" }), _jsxs("strong", { children: [state.streak, " days"] })] }), _jsxs("div", { className: "stat", children: [_jsx("span", { className: "eyebrow", children: "SOLVED" }), _jsx("strong", { children: state.totalSolved })] }), _jsxs("div", { className: "stat", children: [_jsx("span", { className: "eyebrow", children: "SCAN" }), _jsx("strong", { children: puzzle.difficulty })] })] })] }), _jsxs("section", { className: "instrument", children: [_jsxs("div", { className: "toolbar", children: [_jsx("span", { className: "eyebrow", children: "25 EVIDENCE TILES" }), _jsx("span", { className: "rule" }), _jsxs("span", { className: "eyebrow", children: [player.attemptsUsed, "/", player.maxAttempts, " ATTEMPTS"] })] }), finished ? _jsxs("div", { className: "result", children: [_jsx("div", { className: `kicker ${player.solved ? '' : 'warn'}`, children: player.solved ? 'SIGNAL CONFIRMED' : 'TRACE ENDED' }), _jsx("h2", { children: player.solved ? 'You found the quartet.' : 'The pattern stayed hidden.' }), _jsxs("div", { className: "score", children: [player.score, " ", _jsx("small", { children: "PTS" })] }), _jsx("p", { className: "lede", style: { margin: '14px auto 0' }, children: feedback?.explanation || 'Your result is saved to this daily challenge. Come back tomorrow for a new trace.' }), _jsxs("p", { className: "share", children: ["Share spoiler-free: \u201CI traced today\u2019s grid in ", player.attemptsUsed, " attempt", player.attemptsUsed === 1 ? '' : 's', ".\u201D"] }), _jsx(Leaderboard, { rows: state.leaderboard })] }) : _jsxs(_Fragment, { children: [_jsx("div", { className: "grid", children: puzzle.tiles.map((tile) => _jsx(TileView, { tile: tile, selected: orders.has(tile.index), order: orders.get(tile.index), onClick: () => setSelected((old) => old.includes(tile.index) ? old.filter((item) => item !== tile.index) : old.length < 4 ? [...old, tile.index] : old) }, tile.index)) }), _jsxs("div", { className: "actions", children: [_jsxs("button", { className: "button warm", onClick: () => void requestHint(), disabled: player.hintsUsed >= 2, children: ["Hint ", player.hintsUsed, "/2"] }), _jsxs("span", { className: "eyebrow", children: [selected.length, "/4 LOCKED"] }), _jsx("button", { className: "button primary", onClick: () => void submit(), disabled: selected.length !== 4, children: "Submit trace" })] }), feedback && _jsxs("div", { className: `notice ${feedback.correctCount === 4 ? 'good' : 'warn'}`, children: [_jsxs("strong", { children: [feedback.correctCount, "/4 correct."] }), " ", feedback.completed ? feedback.solved ? 'The signal is yours.' : 'No more attempts today.' : 'Adjust your theory and trace again.'] }), hints.length > 0 && _jsx("div", { className: "hint-list", children: hints.map((hint, index) => _jsxs("div", { className: "hint-chip", children: [_jsxs("span", { className: "eyebrow", children: ["HINT ", index + 1] }), _jsx("br", {}), hint] }, hint)) })] })] })] }) });
}
createRoot(document.getElementById('root')).render(_jsx(StrictMode, { children: _jsx(Game, {}) }));
//# sourceMappingURL=game.js.map