<!-- slopgate:commands -->
## Commands

Run these before committing. The pre-commit hook runs `lint`, `dupes` and `coverage` and blocks the commit if one fails.

- `npm run lint`: format, lint rules, import sorting and types. It reports every failure.
- `npm run fix`: auto-fix formatting, import order and fixable lint errors.
- `npm run test`: tests only.
- `npm run coverage`: tests with the coverage threshold.
- `npm run dupes`: duplicate-code scan.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community
structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when
  graphify-out/graph.json exists.
- Use `graphify path "<A>" "<B>"` for relationships and
  `graphify explain "<concept>"` for focused concepts.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead
  of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or
  when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current
  (AST-only, no API cost).


## Monorepo workflow

- Build packages in dependency order before linting or testing (`npm run build` builds `geofirestore-core` before `geofirestore`).
- Keep manifest versions, internal `geofirestore-core` caret ranges, and key ordering aligned with `npm run fix:syncpack` and `npm run lint:syncpack`.
- Bump versions in lockstep with `npm run bump` (uses `bumpp` with `bump.config.ts`, which runs `fix:syncpack` and refreshes `package-lock.json`).
- Write commit messages in Conventional Commits format (`feat:`, `fix:`, `chore:`, etc.); `.husky/commit-msg` enforces this with `commitlint`.
- Running `npm run test` or `npm run coverage` requires Java 21+ on `PATH` for the Firebase Firestore Emulator.
