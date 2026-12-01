# TRACE implementation plan

## Architecture

TRACE is a Devvit Web React application based on Reddit's official React starter. The client lives in `src/client`, server endpoints in `src/server`, and shared contracts and puzzle logic in `src/shared`. Vite builds the client to `dist/client` and the Hono server bundle to `dist/server`; `devvit.json` exposes a splash post entrypoint and a tall expanded game entrypoint.

The server derives the daily key from the UTC calendar date and selects a curated puzzle. It never sends answer positions before a player has completed or exhausted the challenge. Redis is the source of truth for per-user attempts, guesses, hints, completion state, streaks, stats, and the leaderboard. The client only renders the public puzzle tiles and server responses.

## Product design

### Design movement
- Terminal Observatory / 0.07
- Neo-Editorial Puzzlebook / 0.08
- **Signal Noir / 0.85**

### Core principles
- Dense but calm: a dark instrument panel with enough hierarchy to make the puzzle feel considered, not noisy.
- Evidence over decoration: symbols, labels, and feedback are legible and purposeful.
- Tactile progress: selections, hints, and submission states visibly respond without distracting from deduction.
- Reddit-native restraint: no fake login, no external navigation required for the core loop, and clear compact result sharing.

### Color philosophy
Deep navy and charcoal form a low-glare field for sustained focus. Electric cyan marks active reasoning and correct momentum. Warm orange marks pressure, hints, and the daily challenge. Muted lavender and mint are reserved for supporting status so success does not rely on green alone.

### Layout paradigm
A split instrument panel: a compact daily readout and status rail on the left/top, with the 5x5 evidence matrix as the dominant canvas and action controls anchored beneath it. On narrow screens the rail becomes a compact header and the matrix remains the visual center.

### Signature elements
- A four-node TRACE mark that mirrors the four answers.
- Thin “signal trace” rules and corner brackets around interactive surfaces.
- Tile metadata chips that make shape, hue, count, and symmetry inspectable at a glance.

### Interaction philosophy
A tile is selected by deliberate tap/click or keyboard activation. Selection order is shown, deselection is always available before submission, and the server returns only a count of correct choices. Hints reveal one additional rule observation, never a tile position.

### Animation
Use short ease-out fades and a 180–240ms tile lift/glow on selection. Submission uses a brief scan-line sweep. Respect `prefers-reduced-motion` by disabling transforms and nonessential transitions.

### Typography system
Use system sans for interface copy and a compact monospace stack for labels, coordinates, scores, and the TRACE wordmark. Headings are sentence case with tight tracking; supporting labels are uppercase, letter-spaced, and short.

### Brand essence
A daily deduction ritual for people who notice structure. Precise, atmospheric, quietly competitive.

### Brand voice
Headlines are compact and observant. CTAs are direct and mildly conspiratorial.

- “Four tiles. One rule. Find the signal.”
- “The grid is talking. Trace it.”

### Wordmark & logo
The wordmark is paired with four small cyan nodes connected by an angled trace line, representing the hidden quartet rather than spelling the name in a generic font.

### Signature brand color
Electric cyan `#63e6ff`, used as a restrained reasoning accent against the navy field.

## Project structure

- `src/client`: splash and expanded game React entrypoints plus visual system.
- `src/server`: Hono app, `/api` handlers, Redis persistence, daily puzzle selection, and Reddit post creation.
- `src/shared`: puzzle data, validation, scoring, and API types shared by client/server/tests.
- `public`: build-time assets.
- `tools`: starter TypeScript project references.
