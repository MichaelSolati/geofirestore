import {initializeApp} from 'firebase/app';
import {
  collection,
  connectFirestoreEmulator,
  doc,
  GeoPoint,
  getDoc,
  getFirestore,
  query,
  runTransaction,
  where,
  writeBatch,
} from 'firebase/firestore';
import {afterEach, describe, expect, it} from 'vitest';

import {
  geoAddDoc,
  geoGetDocs,
  geoOnSnapshot,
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
  it('geoAddDoc() and geoSetDoc() encode the GeoPoint with default and non-default customKey', async () => {
    const added = await geoAddDoc(cities, {
      coordinates: new GeoPoint(1, 2),
    });
    const customAdded = await geoAddDoc(
      cities,
      {loc: new GeoPoint(1, 2)},
      'loc',
    );
    await geoSetDoc(doc(cities, 'set-default'), {
      coordinates: new GeoPoint(1, 2),
    });
    await geoSetDoc(
      doc(cities, 'set-custom'),
      {loc: new GeoPoint(1, 2)},
      {merge: true, customKey: 'loc'},
    );
    await geoSetDoc(
      doc(cities, 'set-custom'),
      {note: 'kept', dropped: 'no'},
      {mergeFields: ['note']},
    );
    for (const ref of [
      added,
      customAdded,
      doc(cities, 'set-default'),
      doc(cities, 'set-custom'),
    ]) {
      const data = (await getDoc(ref)).data();
      expect(data.g.geohash).toMatch(/^s01mtw/);
      expect(data.g.geopoint.latitude).toBe(1);
    }
    const merged = (await getDoc(doc(cities, 'set-custom'))).data();
    expect(merged.note).toBe('kept');
    expect(merged.dropped).toBeUndefined();
  });

  it('geoUpdateDoc() re-encodes moved GeoPoints (including customKey) and preserves hash on non-geo updates', async () => {
    const ref = doc(cities, 'a');
    await geoSetDoc(ref, {loc: new GeoPoint(1, 2)}, {customKey: 'loc'});
    const before = (await getDoc(ref)).data().g.geohash;
    await geoUpdateDoc(ref, {loc: new GeoPoint(40, 40)}, 'loc');
    const after = (await getDoc(ref)).data().g;
    expect(after.geohash).not.toBe(before);
    expect(after.geopoint.latitude).toBe(40);

    await geoUpdateDoc(ref, {label: 'meta-only'}, 'loc');
    expect((await getDoc(ref)).data().g.geohash).toBe(after.geohash);
    expect((await getDoc(ref)).data().label).toBe('meta-only');
  });

  it('geoSet() and geoUpdate() work in batches and transactions (including GeoPoint updates)', async () => {
    const batch = writeBatch(db);
    geoUpdate(
      geoSet(batch, doc(cities, 'b'), {coordinates: new GeoPoint(5, 5)}),
      doc(cities, 'b'),
      {count: 1},
    );
    await batch.commit();
    await runTransaction(db, async transaction => {
      geoSet(
        transaction,
        doc(cities, 'c'),
        {coordinates: new GeoPoint(6, 6)},
        {merge: true},
      );
      geoUpdate(transaction, doc(cities, 'b'), {
        coordinates: new GeoPoint(5.1, 5.1),
      });
    });
    const snapshot = await geoGetDocs(cities, {
      center: new GeoPoint(5, 5),
      radius: 500,
    });
    expect(snapshot.docs.map(d => d.id).sort()).toEqual(['b', 'c']);
    expect((await getDoc(doc(cities, 'b'))).data().g.geopoint.latitude).toBe(
      5.1,
    );
  });

  it('geoGetDocs() supports query() + where(), limit, and source options', async () => {
    await geoSetDoc(doc(cities, 'bbq-1'), {
      type: 'BBQ',
      coordinates: new GeoPoint(30.267, -97.743),
    });
    await geoSetDoc(doc(cities, 'taco-1'), {
      type: 'Tacos',
      coordinates: new GeoPoint(30.268, -97.743),
    });

    const filtered = await geoGetDocs(
      query(cities, where('type', '==', 'BBQ')),
      {
        center: new GeoPoint(30.267, -97.743),
        radius: 10,
      },
    );
    expect(filtered.docs.map(d => d.id)).toEqual(['bbq-1']);

    const server = await geoGetDocs(
      cities,
      {center: new GeoPoint(30.267, -97.743), radius: 10, limit: 1},
      {source: 'server'},
    );
    expect(server.docs.map(d => d.id)).toEqual(['bbq-1']);

    const cache = await geoGetDocs(
      cities,
      {center: new GeoPoint(30.267, -97.743), radius: 10},
      {source: 'cache'},
    );
    expect(cache.size).toBeGreaterThanOrEqual(0);
  });

  it('geoOnSnapshot() emits added, modified, and removed docChanges and unsubscribes', async () => {
    const center = new GeoPoint(30.267, -97.743);
    const ref = doc(cities, 'live-1');
    const seen: string[] = [];

    const unsub = await new Promise<() => void>((resolve, reject) => {
      const u = geoOnSnapshot(cities, {center, radius: 5})(snapshot => {
        seen.push(...snapshot.docChanges().map(c => `${c.type}:${c.doc.id}`));
        resolve(u);
      }, reject);
    });

    await geoSetDoc(ref, {name: 'Live', coordinates: center});
    await new Promise(r => setTimeout(r, 150));
    await geoUpdateDoc(ref, {name: 'Live Updated'});
    await new Promise(r => setTimeout(r, 150));
    await geoUpdateDoc(ref, {coordinates: new GeoPoint(50, 50)});
    await new Promise(r => setTimeout(r, 200));
    unsub();

    expect(seen).toContain('added:live-1');
    expect(seen).toContain('modified:live-1');
    expect(seen).toContain('removed:live-1');
  });
});
