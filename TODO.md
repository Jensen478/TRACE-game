# TRACE delivery TODO

- [ ] The application is a Devvit Web app built from the official React starter and runs inside a Reddit Interactive Post using the supported CLI/SDK layout.
- [ ] Every UTC day serves one curated 5x5 puzzle to all players, with exactly four intended answer indices, two progressive hints, a difficulty, and a rule explanation validated by a puzzle utility.
- [ ] The client displays 25 accessible interactive geometric tiles, allows exactly four distinct selections, supports deselection, and provides loading, error, hint, feedback, empty, and result states.
- [ ] Guesses are submitted to the server; the server validates tile bounds, uniqueness, identity, attempt count, duplicate guesses, and completion state.
- [ ] Feedback exposes only the number of correct selected tiles before completion; solutions are withheld until win/loss completion.
- [ ] Each player has at most five attempts, with server-side scores of 100/85/70/55/40 and zero for unsolved challenges.
- [ ] Redis stores daily puzzle metadata, per-user attempts/results/hints, streaks, personal statistics, and leaderboard data; refreshes preserve progress and completed days cannot be reset.
- [ ] The UI is responsive, keyboard accessible, high contrast, reduced-motion aware, and uses the Signal Noir TRACE visual system.
- [ ] README includes setup, playtest, upload/deploy, test commands, Reddit test subreddit steps, and troubleshooting.
- [ ] Automated tests cover puzzle validation, scoring, selection rules, UTC date handling, and answer-count behavior.
