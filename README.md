# GeoFirestore monorepo

Location-based querying and filtering for Firebase Cloud Firestore.

## Packages

| Package | Directory | Description |
|---|---|---|
| `geofirestore` | [packages/geofirestore](packages/geofirestore) | High-level GeoFirestore wrapper classes over Firestore. |
| `geofirestore-core` | [packages/core](packages/core) | Core encoding, validation, geohash query generation, and snapshot utilities. |

## Prerequisites

- Node.js 22 or newer (CI and releases run on Node 24)
- Java 21 or newer on `PATH` for the Firebase Firestore Emulator

## Development commands

```bash
npm ci
npm run build      # Build geofirestore-core, then geofirestore
npm run lint       # Run syncpack, gts (ESLint 9 + Prettier 3 + import sort), and tsc
npm run fix        # Auto-fix formatting, imports, and package manifest alignment
npm run dupes      # Run jscpd duplicate-code scan
npm run test       # Run Vitest suites against the Firebase Firestore Emulator
npm run coverage   # Run Vitest suites with v8 coverage thresholds
npm run docs:stage # Generate TypeDoc documentation and stage examples
```

## Versioning and releases

All packages share a lockstep version managed with `bumpp`, `syncpack`, and `conventional-changelog`.

- Commit messages must follow [Conventional Commits](https://www.conventionalcommits.org/) (enforced by `commitlint` in `.husky/commit-msg`).
- Releases run from GitHub Actions (`Release` workflow, `workflow_dispatch` on `main`), publishing both packages to npm via OIDC trusted publishing (`--provenance`), deploying TypeDoc sites to Firebase Hosting, and tagging the release commit.

## Upgrading from 5.x

See [MIGRATION.md](MIGRATION.md).

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before opening a pull request.
