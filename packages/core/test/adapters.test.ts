import 'firebase/compat/firestore';

import {
  Firestore as AdminFirestore,
  GeoPoint as AdminGeoPoint,
} from '@google-cloud/firestore';
import {initializeApp} from 'firebase/app';
import firebaseCompat from 'firebase/compat/app';
import {
  collection as webCollection,
  connectFirestoreEmulator,
  doc as webDoc,
  GeoPoint as WebGeoPoint,
  getFirestore,
  setDoc,
} from 'firebase/firestore';
import {afterEach, describe, expect, it} from 'vitest';

import {geoQueryGet, geoQueryOnSnapshot} from '../src';
import {encodeDocumentAdd} from '../src/api/encode';
import {
  geoQueryGet as webGeoQueryGet,
  geoQueryOnSnapshot as webGeoQueryOnSnapshot,
} from '../src/web';
import {afterEachHelper, wait} from './common';

const projectId = 'geofirestore';
const collectionName = 'geofirestore-core-adapter-tests';
const places = [
  {id: 'near', lat: 10, lng: 10},
  {id: 'close', lat: 10.1, lng: 10.1},
  {id: 'far', lat: 50, lng: 50},
];

type Harness = {
  query: () => unknown;
  seed: () => Promise<void>;
  get: typeof geoQueryGet;
  onSnapshot: typeof geoQueryOnSnapshot;
  point: (lat: number, lng: number) => {latitude: number; longitude: number};
};

function webHarness(): Harness {
  const db = getFirestore(initializeApp({projectId}, 'adapter-web'));
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
  return {
    query: () => webCollection(db, collectionName),
    seed: async () => {
      for (const p of places) {
        await setDoc(
          webDoc(db, collectionName, p.id),
          encodeDocumentAdd({coordinates: new WebGeoPoint(p.lat, p.lng)}),
        );
      }
    },
    get: webGeoQueryGet as any,
    onSnapshot: webGeoQueryOnSnapshot as any,
    point: (lat, lng) => new WebGeoPoint(lat, lng),
  };
}

function compatHarness(): Harness {
  const app = firebaseCompat.initializeApp({projectId}, 'adapter-compat');
  const db = app.firestore();
  db.useEmulator('127.0.0.1', 8080);
  return {
    query: () => db.collection(collectionName),
    seed: async () => {
      for (const p of places) {
        await db
          .collection(collectionName)
          .doc(p.id)
          .set(
            encodeDocumentAdd({
              coordinates: new firebaseCompat.firestore.GeoPoint(p.lat, p.lng),
            }),
          );
      }
    },
    get: geoQueryGet,
    onSnapshot: geoQueryOnSnapshot,
    point: (lat, lng) => new firebaseCompat.firestore.GeoPoint(lat, lng),
  };
}

function adminHarness(): Harness {
  const db = new AdminFirestore({projectId});
  return {
    query: () => db.collection(collectionName),
    seed: async () => {
      for (const p of places) {
        await db
          .collection(collectionName)
          .doc(p.id)
          .set(
            encodeDocumentAdd({coordinates: new AdminGeoPoint(p.lat, p.lng)}),
          );
      }
    },
    get: geoQueryGet,
    onSnapshot: geoQueryOnSnapshot,
    point: (lat, lng) => new AdminGeoPoint(lat, lng),
  };
}

describe.each([
  ['modular Web SDK', webHarness],
  ['firebase/compat', compatHarness],
  ['@google-cloud/firestore', adminHarness],
])('geo queries with %s', (_name, createHarness) => {
  const harness = createHarness();

  afterEach(afterEachHelper);

  it('get() returns only documents inside the radius', async () => {
    await harness.seed();
    const snapshot = await harness.get(harness.query() as any, {
      center: harness.point(10, 10) as any,
      radius: 100,
    });
    expect(snapshot.docs.map(d => d.id).sort()).toEqual(['close', 'near']);
    snapshot.docs.forEach(d => expect(d.exists).toBe(true));
  });

  it('get() sorts by distance and honors limit', async () => {
    await harness.seed();
    const snapshot = await harness.get(harness.query() as any, {
      center: harness.point(10, 10) as any,
      radius: 100,
      limit: 1,
    });
    expect(snapshot.docs.map(d => d.id)).toEqual(['near']);
  });

  it('get() without a center returns every document', async () => {
    await harness.seed();
    const snapshot = await harness.get(harness.query() as any, {limit: 3});
    expect(snapshot.size).toBe(3);
  });

  it('onSnapshot() emits matching documents and unsubscribes', async () => {
    await harness.seed();
    const ids = await new Promise<string[]>((resolve, reject) => {
      const unsubscribe = harness.onSnapshot(harness.query() as any, {
        center: harness.point(10, 10) as any,
        radius: 100,
      })(snapshot => {
        unsubscribe();
        resolve(snapshot.docs.map(d => d.id).sort());
      }, reject);
    });
    expect(ids).toEqual(['close', 'near']);
    await wait(200);
  });
});
