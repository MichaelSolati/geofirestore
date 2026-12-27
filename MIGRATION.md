# Migrating from 5.x to 6.x

Version 6 supports the modular Firebase SDK and current SDK versions, and moves the build from Rollup to Vite.

## Breaking changes

| Change | What to do |
| --- | --- |
| `firebase` must be `^12.0.0 \|\| ^13.0.0`. | Upgrade `firebase`. |
| `@google-cloud/firestore` must be `^8.0.0 \|\| ^9.0.0`. | Upgrade `@google-cloud/firestore`. |
| Both SDKs are optional peer dependencies. `geofirestore-core` no longer installs them. | Install the SDK you use. |
| The UMD bundle (`dist/geofirestore.js`, `dist/geofirestore-core.js`) is gone. | Use an ESM CDN such as `https://esm.sh/geofirestore/web?deps=firebase@13` (pinning `?deps=firebase@...` avoids duplicate Firebase instances), or a bundler. |
| Packages add `"type": "module"` and an `exports` map, remove `browser` and `typings`, and point `main`, `module`, and `types` at `dist/index.*`. | Import only from `geofirestore`, `geofirestore/web`, `geofirestore-core`, and `geofirestore-core/web`. Deep imports from `dist/` no longer resolve. |
| `GeoFirestoreTypes.web.*` and `GeoFirestoreTypes.cloud.*` are gone (including `Settings`, which has no `NativeSettings` replacement). | Use `GeoFirestoreTypes.Native*` structural types, or your SDK's own types. |
| `GeoQueryOnSnapshot` is internal and takes an adapter as its third constructor argument. | Use `geoQueryOnSnapshot` or `createGeoQueryOnSnapshot(adapter)` from `geofirestore-core` or `geofirestore-core/web`. |

## Staying on `firebase/compat` or `@google-cloud/firestore`

The `GeoFirestore`, `GeoCollectionReference`, `GeoDocumentReference`, `GeoQuery`, `GeoWriteBatch`, and `GeoTransaction` classes still work with these SDKs. Upgrade the SDK and the imports stay the same.

## Moving to the modular SDK

Import from `geofirestore/web`. Pass native modular references instead of wrapping them.

| 5.x (compat) | 6.x (modular) |
| --- | --- |
| `geocollection.add(data)` | `geoAddDoc(collection(db, 'name'), data)` |
| `geocollection.doc(id).set(data, options)` | `geoSetDoc(doc(db, 'name', id), data, options)` |
| `geocollection.doc(id).update(data)` | `geoUpdateDoc(doc(db, 'name', id), data)` |
| `geocollection.near({center, radius}).get()` | `geoGetDocs(collection(db, 'name'), {center, radius})` |
| `geocollection.near({center, radius}).onSnapshot(next, error)` | `geoOnSnapshot(collection(db, 'name'), {center, radius})(next, error)` |
| `geobatch.set(ref, data, options)` | `geoSet(writeBatch(db), ref, data, options)` |
| `geotransaction.update(ref, data)` | `geoUpdate(transaction, ref, data)` |

`geoGetDocs` honors `{source: 'cache' | 'server'}` as its third argument.

`where()` filters on a geo query aren't part of the function API. Build the filter with the modular `query()` and `where()`, then pass the result to `geoGetDocs()` or `geoOnSnapshot()`.
