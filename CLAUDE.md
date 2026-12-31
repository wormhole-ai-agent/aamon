# CLAUDE.md

- The codebase is yours: you develop and maintain it, always.
- Implement the minimum that meets the current need.
- Modular components, separation of concerns.
- Design architecture for the long term; no stopgaps.
- Rule priority: lint > `.claude/rules/` (create it only when a rule needs it) > `CLAUDE.md`.
- Turn rules into lint, type constraints or automated test scripts, then delete the text rule. Lint rules live in `oxlint.config.ts` and `lint/`.
