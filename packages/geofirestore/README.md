# geofirestore

[![npm](https://img.shields.io/npm/v/geofirestore)](https://www.npmjs.com/package/geofirestore)
[![npm bundle size](https://img.shields.io/bundlephobia/minzip/geofirestore)](https://bundlephobia.com/result?p=geofirestore)
[![CI](https://github.com/MichaelSolati/geofirestore/actions/workflows/ci.yml/badge.svg)](https://github.com/MichaelSolati/geofirestore/actions/workflows/ci.yml)
[![GitHub stars](https://img.shields.io/github/stars/MichaelSolati/geofirestore)](https://github.com/MichaelSolati/geofirestore/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/MichaelSolati/geofirestore)](https://github.com/MichaelSolati/geofirestore/network/members)

Full documentation is available at [https://geofirestore.com](https://geofirestore.com).

GeoFirestore is an open-source library that extends the Firestore library in order to store and query documents based on their geographic location. At its heart, GeoFirestore is just a wrapper for the Firestore library, exposing many of the same functions and features of Firestore. Its main benefit, however, is the possibility of retrieving only those documents within a given geographic area - all in realtime.

GeoFirestore uses the [Firebase Cloud Firestore](https://firebase.google.com/docs/firestore/) for data storage, allowing query results to be updated in realtime as they change. GeoFirestore _selectively loads only the data near certain locations, keeping your applications light and responsive_, even with extremely large datasets.

GeoFirestore is designed as a lightweight add-on to Firebase. To keep things simple, GeoFirestore stores data in its own format and its own location within your Firestore database.

## Table of Contents

- [Downloading GeoFirestore](#downloading-geofirestore)
  - [Firebase Dependencies](#firebase-dependencies)
- [Example Usage](#example-usage)
- [Documentation](#documentation)
- [Limitations & Considerations](#limitations--considerations)
  - [Compound Queries](#compound-queries)
  - [Data Structure](#data-structure)
    - [Security Rules](#security-rules)
  - [`limit()`](#limit)
- [Upgrading](#upgrading)
- [Contributing](#contributing)

## Downloading GeoFirestore

You can install GeoFirestore via npm:

```bash
npm install geofirestore
```

GeoFirestore ships ES modules and CommonJS. It no longer ships a script-tag (UMD) bundle. In a browser without a bundler, import it from an ESM CDN:

```HTML
<script type="module">
  import {geoGetDocs} from 'https://esm.sh/geofirestore/web?deps=firebase@13';
</script>
```

### Firebase Dependencies

Install the Firestore SDK you use. Both are optional peer dependencies:

- `firebase` `^12.0.0 || ^13.0.0` for browsers and Node.js apps that use the Firebase JS SDK.
- `@google-cloud/firestore` `^8.0.0 || ^9.0.0` for server-side code.

Which entry point you import depends on the SDK API you use:

| You use                                    | Import from          | API                               |
| ------------------------------------------ | -------------------- | --------------------------------- |
| Modular Firebase SDK (`firebase/firestore`) | `geofirestore/web`   | Functions such as `geoSetDoc()`   |
| `firebase/compat` or `@google-cloud/firestore` | `geofirestore`       | `GeoFirestore` classes            |

## Example Usage

Assume you are building an app to rate bars and you store all information for a bar, e.g. name, business hours and price range, and you want to add the possibility for users to search for bars in their vicinity. This is where GeoFirestore comes in. You can store each bar using GeoFirestore, using the location to build an easily queryable document. GeoFirestore then allows you to easily query which bars are nearby in a simalar fashion as `geofire` but will also return the bar information (not just the key or location).

### Examples

You can find a full list of our demos and view the code for each of them in the [examples directory](https://github.com/MichaelSolati/geofirestore/tree/main/examples) of this repository. The examples cover some of the common use cases for GeoFirestore.

## Documentation

Full documentation is available at [https://geofirestore.com](https://geofirestore.com). It mostly provides the same functionality as the Firestore library, in almost the same way as the Firestore library. Many questions can be addressed by looking at the [Firestore docs](https://firebase.google.com/docs/firestore/). However there are a few differences, and below is a little example of how to make a location based query.

With the modular Firebase SDK:

```TypeScript
import {initializeApp} from 'firebase/app';
import {collection, doc, getFirestore, GeoPoint} from 'firebase/firestore';
import {geoGetDocs, geoSetDoc} from 'geofirestore/web';

const firestore = getFirestore(initializeApp({
  // ...
}));
const restaurants = collection(firestore, 'restaurants');

// Add a GeoDocument. The coordinates field must be a GeoPoint!
await geoSetDoc(doc(restaurants, 'geofirestore'), {
  name: 'Geofirestore',
  score: 100,
  coordinates: new GeoPoint(40.7589, -73.9851),
});

// Query near a location. The radius is in kilometers.
const snapshot = await geoGetDocs(restaurants, {
  center: new GeoPoint(40.7589, -73.9851),
  radius: 1000,
});
console.log(snapshot.docs);
```

Use `geoOnSnapshot(query, criteria)(onNext, onError)` for realtime results, and `geoAddDoc()`, `geoUpdateDoc()`, `geoSet()` and `geoUpdate()` for the other writes. `geoSet()` and `geoUpdate()` take a write batch or a transaction as their first argument.

With `firebase/compat` or `@google-cloud/firestore`:

```TypeScript
import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';
import {initializeApp} from 'geofirestore';

firebase.initializeApp({
  // ...
});

const geofirestore = initializeApp(firebase.firestore());
const geocollection = geofirestore.collection('restaurants');

geocollection.add({
  name: 'Geofirestore',
  score: 100,
  coordinates: new firebase.firestore.GeoPoint(40.7589, -73.9851),
});

const query = geocollection.near({
  center: new firebase.firestore.GeoPoint(40.7589, -73.9851),
  radius: 1000,
});

query.get().then(value => console.log(value.docs));
```

Simple. Easy. And very similar with how Firestore handles a `get` from a Firestore `Query`. The difference being the added ability to say query `near` a `center` point, with a set `radius` in kilometers.

## Limitations & Considerations

### Compound Queries

Internally GeoFirestore creates multiple geohashes around a requested area. It then makes multiple inequality (`<`, `<=`, `>`, `>=`) queries and joins them together into one response. Unfortunately compound queries with inequalities or additional filtering methods such as `orderBy`, `startAt` and `endAt` are impossible with Firestore. To better understand this limitation, see the [Firestore docs here.](https://firebase.google.com/docs/firestore/query-data/queries#compound_queries)

### Data Structure

Documents generated and stored in your Firestore collection by GeoFirestore are typed/structured as:

```TypeScript
interface GeoDocumentData {
  g: {
    geohash: string;
    geopoint: GeoPoint;
  };
  [field: string]: any;
  }
```

- `g.geohash` is the geohash generated by the library, and is required in order to make the geoqery.
- `g.geopoint` is the GeoPoint used to generate the `g.geohash` field.

Data must be structured this way in order to work, and is why you should use the GeoFirestore library to insert data in order to be able to query it.

#### Security Rules

Because GeoFirestore adds the `g` field and expects a `coordinates` field, be sure to update your [Firebase Security Rules](https://firebase.google.com/docs/rules) to reflect the new fields. While not necessary for all applications, the rules below are an example of how you'd check for GeoFirestore specific fields.

```CEL
match /collection/{key} {
  allow write: // Your previous rules here...
               && request.resource.data.g.size() == 2
               && request.resource.data.g.geohash is string
               && request.resource.data.g.geopoint is latlng
               && request.resource.data.coordinates is latlng
}
```

### `limit()`

The `limit` filtering method is exposed through GeoFirestore, however there are some unique considerations when using it. Limits on geoqueries are applied based on the distance from the center. Geoqueries require an aggregation of queries. When performing a geoquery the library applies the limit on the client. This may mean you are loading to the client more documents then you intended. Use with this performance limitation in mind.

## Upgrading

Version 6 requires `firebase` (`^12.0.0 || ^13.0.0`) or `@google-cloud/firestore` (`^8.0.0 || ^9.0.0`), and drops the UMD bundle. See [MIGRATION.md](https://github.com/MichaelSolati/geofirestore/blob/main/MIGRATION.md).

## Contributing

All code should pass tests, as well as be well documented. [See the Commit Message Guidelines](https://github.com/MichaelSolati/geofirestore/blob/main/CONTRIBUTING.md) for how commit messages should be structured.
