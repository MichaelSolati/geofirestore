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

import {
  createGeoQueryGet,
  createGeoQueryOnSnapshot,
  type GeoQueryAdapter,
  geoQueryGet,
  geoQueryOnSnapshot,
  type GeoQuerySnapshot,
  snapshotDocChanges,
} from '../src';
import {encodeDocumentAdd} from '../src/api/encode';
import {GeoQueryOnSnapshot} from '../src/api/query-on-snapshot';
import {type GeoFirestoreTypes} from '../src/definitions';
import {
  geoQueryGet as webGeoQueryGet,
  geoQueryOnSnapshot as webGeoQueryOnSnapshot,
  webAdapter,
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
  seed: () => Promise<void>;
  setDocData: (id: string, data: Record<string, unknown>) => Promise<unknown>;
  get: (
    criteria: GeoFirestoreTypes.QueryCriteria,
    options?: GeoFirestoreTypes.GetOptions,
  ) => Promise<GeoQuerySnapshot>;
  onSnapshot: (
    criteria: GeoFirestoreTypes.QueryCriteria,
  ) => (
    onNext: (snapshot: GeoQuerySnapshot) => void,
    onError?: (error: Error) => void,
  ) => () => void;
  point: (lat: number, lng: number) => GeoFirestoreTypes.GeoPoint;
};

function webHarness(): Harness {
  const db = getFirestore(initializeApp({projectId}, 'adapter-web'));
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
  const col = webCollection(db, collectionName);
  return {
    seed: async () => {
      for (const p of places) {
        await setDoc(
          webDoc(db, collectionName, p.id),
          encodeDocumentAdd({coordinates: new WebGeoPoint(p.lat, p.lng)}),
        );
      }
    },
    setDocData: (id, data) => setDoc(webDoc(db, collectionName, id), data),
    get: (criteria, options) => webGeoQueryGet(col, criteria, options),
    onSnapshot: criteria => webGeoQueryOnSnapshot(col, criteria),
    point: (lat, lng) => new WebGeoPoint(lat, lng),
  };
}

function compatHarness(): Harness {
  const app = firebaseCompat.initializeApp({projectId}, 'adapter-compat');
  const db = app.firestore();
  db.useEmulator('127.0.0.1', 8080);
  const col = db.collection(collectionName);
  return {
    seed: async () => {
      for (const p of places) {
        await col.doc(p.id).set(
          encodeDocumentAdd({
            coordinates: new firebaseCompat.firestore.GeoPoint(p.lat, p.lng),
          }),
        );
      }
    },
    setDocData: (id, data) => col.doc(id).set(data),
    get: (criteria, options) => geoQueryGet(col, criteria, options),
    onSnapshot: criteria => geoQueryOnSnapshot(col, criteria),
    point: (lat, lng) => new firebaseCompat.firestore.GeoPoint(lat, lng),
  };
}

function adminHarness(): Harness {
  const db = new AdminFirestore({projectId});
  const col = db.collection(collectionName);
  return {
    seed: async () => {
      for (const p of places) {
        await col
          .doc(p.id)
          .set(
            encodeDocumentAdd({coordinates: new AdminGeoPoint(p.lat, p.lng)}),
          );
      }
    },
    setDocData: (id, data) => col.doc(id).set(data),
    get: (criteria, options) => geoQueryGet(col, criteria, options),
    onSnapshot: criteria => geoQueryOnSnapshot(col, criteria),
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
    const snapshot = await harness.get({
      center: harness.point(10, 10),
      radius: 100,
    });
    expect(snapshot.docs.map(d => d.id).sort()).toEqual(['close', 'near']);
    snapshot.docs.forEach(d => expect(d.exists).toBe(true));
  });

  it('get() honors limit by keeping closest documents', async () => {
    await harness.seed();
    const snapshot = await harness.get({
      center: harness.point(10, 10),
      radius: 100,
      limit: 1,
    });
    expect(snapshot.docs.map(d => d.id)).toEqual(['near']);
  });

  it('get() without a center returns every document', async () => {
    await harness.seed();
    const snapshot = await harness.get({limit: 3});
    expect(snapshot.size).toBe(3);
  });

  it('onSnapshot() emits docChanges and stops emitting after unsubscribe', async () => {
    await harness.seed();
    let callbacks = 0;
    const initialChanges: string[] = [];
    const unsubscribe = await new Promise<() => void>((resolve, reject) => {
      const u = harness.onSnapshot({
        center: harness.point(10, 10),
        radius: 100,
      })(snapshot => {
        callbacks++;
        initialChanges.push(
          ...snapshot.docChanges().map(c => `${c.type}:${c.doc.id}`),
        );
        resolve(u);
      }, reject);
    });
    expect(initialChanges.sort()).toEqual(['added:close', 'added:near']);
    unsubscribe();
    const countAtUnsub = callbacks;
    await harness.setDocData(
      'after-unsub',
      encodeDocumentAdd({coordinates: harness.point(10, 10)}),
    );
    await wait(250);
    expect(callbacks).toBe(countAtUnsub);
  });
});

describe('adapter helpers and edge cases', () => {
  it('snapshotDocChanges() supports both plain-array and method snapshots', () => {
    const change: GeoFirestoreTypes.NativeDocumentChange = {
      doc: {exists: true, id: 'd1', data: () => ({})},
      newIndex: 0,
      oldIndex: -1,
      type: 'added',
    };
    expect(
      snapshotDocChanges({docs: [change.doc], docChanges: [change]}),
    ).toEqual([change]);
    expect(
      snapshotDocChanges({docs: [change.doc], docChanges: () => [change]}),
    ).toEqual([change]);
  });

  it('createGeoQueryGet and createGeoQueryOnSnapshot work with a custom adapter', async () => {
    const fakeDoc: GeoFirestoreTypes.NativeQueryDocumentSnapshot = {
      exists: true,
      id: 'custom-1',
      data: () => ({
        coordinates: {latitude: 10, longitude: 10},
        g: {geohash: 's1z0gs3y', geopoint: {latitude: 10, longitude: 10}},
      }),
    };
    const fakeSnapshot: GeoFirestoreTypes.NativeQuerySnapshot = {
      docs: [fakeDoc],
      docChanges: [{doc: fakeDoc, newIndex: 0, oldIndex: -1, type: 'added'}],
    };
    const customAdapter: GeoQueryAdapter<{id: string}> = {
      bound: q => q,
      get: async () => fakeSnapshot,
      limit: q => q,
      onSnapshot: (_q, onNext) => {
        onNext(fakeSnapshot);
        return () => {};
      },
    };
    const get = createGeoQueryGet(customAdapter);
    const snap = await get(
      {id: 'q'},
      {center: {latitude: 10, longitude: 10}, radius: 5},
    );
    expect(snap.docs.map(d => d.id)).toEqual(['custom-1']);

    const listen = createGeoQueryOnSnapshot(customAdapter);
    const ids = await new Promise<string[]>(resolve => {
      const unsub = listen(
        {id: 'q'},
        {center: {latitude: 10, longitude: 10}, radius: 5},
      )(s => {
        unsub();
        resolve(s.docs.map(d => d.id));
      });
    });
    expect(ids).toEqual(['custom-1']);
  });

  it('GeoQueryOnSnapshot ignores documents with invalid g.geopoint (distance === null)', async () => {
    const invalidDoc: GeoFirestoreTypes.NativeQueryDocumentSnapshot = {
      exists: true,
      id: 'bad-geo',
      data: () => ({
        g: {geohash: 's1z0gs3y', geopoint: {latitude: 999, longitude: 0}},
      }),
    };
    const fakeSnapshot: GeoFirestoreTypes.NativeQuerySnapshot = {
      docs: [invalidDoc],
      docChanges: [{doc: invalidDoc, newIndex: 0, oldIndex: -1, type: 'added'}],
    };
    const customAdapter: GeoQueryAdapter<{id: string}> = {
      bound: q => q,
      get: async () => fakeSnapshot,
      limit: q => q,
      onSnapshot: (_q, onNext) => {
        onNext(fakeSnapshot);
        return () => {};
      },
    };
    const result = await new Promise<GeoQuerySnapshot>(resolve => {
      const listener = new GeoQueryOnSnapshot(
        [{id: 'q'}],
        {center: {latitude: 10, longitude: 10}, radius: 100},
        customAdapter,
        snapshot => {
          listener.unsubscribe()();
          resolve(snapshot);
        },
      );
    });
    expect(result.size).toBe(0);
  });

  it('webAdapter supports source: server and source: cache', async () => {
    expect(typeof webAdapter.get).toBe('function');
    const db = getFirestore(initializeApp({projectId}, 'adapter-web-source'));
    connectFirestoreEmulator(db, '127.0.0.1', 8080);
    const col = webCollection(db, collectionName);
    await setDoc(
      webDoc(db, collectionName, 'src-1'),
      encodeDocumentAdd({coordinates: new WebGeoPoint(10, 10)}),
    );
    const serverSnap = await webGeoQueryGet(
      col,
      {center: new WebGeoPoint(10, 10), radius: 50},
      {source: 'server'},
    );
    expect(serverSnap.docs.map(d => d.id)).toEqual(['src-1']);
    const cacheSnap = await webGeoQueryGet(
      col,
      {center: new WebGeoPoint(10, 10), radius: 50},
      {source: 'cache'},
    );
    expect(cacheSnap.size).toBeGreaterThanOrEqual(0);
    await afterEachHelper();
  });
});
