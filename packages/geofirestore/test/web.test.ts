import {initializeApp} from 'firebase/app';
import {
  collection,
  connectFirestoreEmulator,
  doc,
  GeoPoint,
  getDoc,
  getFirestore,
  runTransaction,
  writeBatch,
} from 'firebase/firestore';
import {afterEach, describe, expect, it} from 'vitest';

import {
  geoAddDoc,
  geoGetDocs,
  geoSet,
  geoSetDoc,
  geoUpdate,
  geoUpdateDoc,
} from '../src/web';

const db = getFirestore(initializeApp({projectId: 'geofirestore'}, 'web-test'));
connectFirestoreEmulator(db, '127.0.0.1', 8080);
const cities = collection(db, 'geofirestore-web-tests');

afterEach(async () => {
  const host = process.env.FIRESTORE_EMULATOR_HOST || '127.0.0.1:8080';
  await fetch(
    `http://${host}/emulator/v1/projects/geofirestore/databases/(default)/documents`,
    {method: 'DELETE'},
  );
});

describe('modular Web SDK entry', () => {
  it('geoAddDoc() and geoSetDoc() encode the GeoPoint', async () => {
    const added = await geoAddDoc(cities, {
      coordinates: new GeoPoint(1, 2),
    });
    await geoSetDoc(
      doc(cities, 'set'),
      {coordinates: new GeoPoint(1, 2)},
      {merge: true, customKey: 'coordinates'},
    );
    for (const ref of [added, doc(cities, 'set')]) {
      const data = (await getDoc(ref)).data();
      expect(data.g.geohash).toMatch(/^s01mtw/);
      expect(data.g.geopoint.latitude).toBe(1);
    }
  });

  it('geoUpdateDoc() re-encodes a moved GeoPoint', async () => {
    const ref = doc(cities, 'a');
    await geoSetDoc(ref, {coordinates: new GeoPoint(1, 2)});
    const before = (await getDoc(ref)).data().g.geohash;
    await geoUpdateDoc(ref, {coordinates: new GeoPoint(40, 40)});
    const after = (await getDoc(ref)).data().g;
    expect(after.geohash).not.toBe(before);
    expect(after.geopoint.latitude).toBe(40);
  });

  it('geoSet() and geoUpdate() work in batches and transactions', async () => {
    const batch = writeBatch(db);
    geoUpdate(
      geoSet(batch, doc(cities, 'b'), {coordinates: new GeoPoint(5, 5)}),
      doc(cities, 'b'),
      {count: 1},
    );
    await batch.commit();
    await runTransaction(db, async transaction => {
      geoSet(transaction, doc(cities, 'c'), {coordinates: new GeoPoint(6, 6)});
    });
    const snapshot = await geoGetDocs(cities, {
      center: new GeoPoint(5, 5),
      radius: 500,
    });
    expect(snapshot.docs.map(d => d.id).sort()).toEqual(['b', 'c']);
  });
});
