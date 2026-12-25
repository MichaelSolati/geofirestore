# geofirestore-core

[![npm](https://img.shields.io/npm/v/geofirestore-core)](https://www.npmjs.com/package/geofirestore-core)
[![npm bundle size](https://img.shields.io/bundlephobia/minzip/geofirestore-core)](https://bundlephobia.com/result?p=geofirestore-core)
[![CI](https://github.com/MichaelSolati/geofirestore/actions/workflows/ci.yml/badge.svg)](https://github.com/MichaelSolati/geofirestore/actions/workflows/ci.yml)

Full documentation is available at [https://core.geofirestore.com](https://core.geofirestore.com).

Lightweight location-based querying and encoding of Firebase Firestore documents for `geofirestore`.

## Entry points

- `geofirestore-core`: encoding, validation, and geo queries for SDKs with method-style queries (`firebase/compat` and `@google-cloud/firestore`). It imports neither SDK.
- `geofirestore-core/web`: the same geo queries for the modular Firebase SDK (`firebase/firestore`).
- `createGeoQueryGet()` and `createGeoQueryOnSnapshot()` build geo queries for any SDK from a `GeoQueryAdapter`.

## Contributing

This package lives in the [geofirestore monorepo](https://github.com/MichaelSolati/geofirestore) under `packages/core`. Read [CONTRIBUTING.md](../../CONTRIBUTING.md) before opening a pull request.
