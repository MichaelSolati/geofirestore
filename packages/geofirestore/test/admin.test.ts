import {Firestore, GeoPoint} from '@google-cloud/firestore';
import {afterAll, afterEach, describe, expect, it} from 'vitest';

import {
  GeoCollectionReference,
  GeoDocumentReference,
  GeoDocumentSnapshot,
  GeoFirestore,
  GeoQuery,
  GeoTransaction,
  GeoWriteBatch,
  initializeApp,
} from '../src';

const db = new Firestore({projectId: 'geofirestore'});
const geo: GeoFirestore = initializeApp(db);
const col: GeoCollectionReference = geo.collection('geofirestore-admin-tests');

afterEach(async () => {
  const host = process.env.FIRESTORE_EMULATOR_HOST || '127.0.0.1:8080';
  await fetch(
    `http://${host}/emulator/v1/projects/geofirestore/databases/(default)/documents`,
    {method: 'DELETE'},
  );
});

afterAll(async () => {
  await db.terminate();
});

describe('@google-cloud/firestore wrapper classes (strict TS, no casts)', () => {
  it('supports GeoCollectionReference, GeoDocumentReference, and GeoDocumentSnapshot', async () => {
    const added: GeoDocumentReference = await col.add({
      name: 'Admin Added',
      type: 'BBQ',
      coordinates: new GeoPoint(30.267, -97.743),
    });
    const snap: GeoDocumentSnapshot = await added.get();
    expect(snap.exists).toBe(true);
    expect(snap.data()?.name).toBe('Admin Added');
    expect(snap.get('type')).toBe('BBQ');

    const ref = col.doc('admin-custom');
    await ref.set({loc: new GeoPoint(30.27, -97.74)}, {customKey: 'loc'});
    await ref.set({note: 'merged'}, {merge: true});
    await ref.update({loc: new GeoPoint(30.28, -97.74)}, 'loc');
    expect((await ref.get()).data()?.note).toBe('merged');

    const seen = await new Promise<string>((resolve, reject) => {
      const unsub = ref.onSnapshot(s => {
        unsub();
        resolve(String(s.data()?.note));
      }, reject);
    });
    expect(seen).toBe('merged');

    await ref.delete();
    expect((await ref.get()).exists).toBe(false);
  });

  it('supports GeoWriteBatch and GeoTransaction', async () => {
    const batch: GeoWriteBatch = geo.batch();
    const r1 = col.doc('b1');
    batch.set(r1, {name: 'B1', coordinates: new GeoPoint(30.267, -97.743)});
    batch.update(r1, {count: 1});
    await batch.commit();

    await geo.runTransaction(async tx => {
      const gtx = new GeoTransaction(tx);
      const before = await gtx.get(r1);
      expect(before.exists).toBe(true);
      gtx.set(col.doc('t1'), {
        name: 'T1',
        coordinates: new GeoPoint(30.268, -97.743),
      });
      gtx.update(r1, {count: 2});
    });

    expect((await r1.get()).data()?.count).toBe(2);
    expect((await col.doc('t1').get()).exists).toBe(true);

    const delBatch = geo.batch();
    delBatch.delete(col.doc('t1'));
    await delBatch.commit();
    expect((await col.doc('t1').get()).exists).toBe(false);
  });

  it('supports GeoQuery near({center, radius, limit}), .limit(), .where(), and onSnapshot()', async () => {
    const batch = geo.batch();
    batch.set(col.doc('q1'), {
      type: 'BBQ',
      coordinates: new GeoPoint(30.267, -97.743),
    });
    batch.set(col.doc('q2'), {
      type: 'Tacos',
      coordinates: new GeoPoint(30.275, -97.743),
    });
    await batch.commit();

    const nearQuery: GeoQuery = col.near({
      center: new GeoPoint(30.267, -97.743),
      radius: 10,
      limit: 1,
    });
    expect((await nearQuery.get()).docs.map(d => d.id)).toEqual(['q1']);

    const filtered = await col
      .where('type', '==', 'Tacos')
      .near({center: new GeoPoint(30.267, -97.743), radius: 10})
      .get();
    expect(filtered.docs.map(d => d.id)).toEqual(['q2']);

    const changes = await new Promise<string[]>((resolve, reject) => {
      const unsub = col
        .near({center: new GeoPoint(30.267, -97.743), radius: 10})
        .onSnapshot(s => {
          unsub();
          resolve(s.docChanges().map(c => `${c.type}:${c.doc.id}`));
        }, reject);
    });
    expect(changes.sort()).toEqual(['added:q1', 'added:q2']);
  });
});
