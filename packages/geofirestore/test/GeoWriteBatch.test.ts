import firebase from 'firebase/compat/app';
import {afterEach, beforeEach, describe, expect, it} from 'vitest';

import {GeoWriteBatch} from '../src/GeoWriteBatch';
import {
  afterEachHelper,
  beforeEachHelper,
  collection,
  failTestOnCaughtError,
  firestore,
  geocollection,
  geofirestore,
  invalidFirestores,
  validDocumentData,
  validGeoDocumentData,
} from './common';

describe('GeoWriteBatch Tests:', () => {
  beforeEach(async () => {
    await beforeEachHelper();
  });

  afterEach(async () => {
    await afterEachHelper();
  });

  describe('Constructor:', () => {
    it('Constructor throws errors given invalid Firestore WriteBatch', () => {
      invalidFirestores.forEach(invalidFirestore => {
        expect(() => new GeoWriteBatch(invalidFirestore)).toThrow(
          'WriteBatch must be an instance of a Firestore WriteBatch',
        );
      });
    });

    it('Constructor does not throw errors given valid Firestore WriteBatch', () => {
      expect(() => new GeoWriteBatch(firestore.batch())).not.toThrow();
    });

    it('Constructor does not throw errors given valid Firestore WriteBatch and custom key', () => {
      expect(
        () => new GeoWriteBatch(firestore.batch(), 'geopoint'),
      ).not.toThrow();
    });
  });

  describe('native:', () => {
    it('native will return the native Firestore WriteBatch instance', () => {
      const batch = firestore.batch();
      const geobatch = new GeoWriteBatch(batch);
      expect(geobatch.native).toBe(batch);
    });
  });

  describe('set():', () => {
    it('set() returns the current GeoWriteBatch given a GeoDocumentReference', () => {
      const geowritebatch = geofirestore.batch();
      const set = geowritebatch.set(
        geocollection.doc(),
        validDocumentData()[0],
      );
      expect(set).toEqual(geowritebatch);
    });

    it('set() without a GeoDocumentReference or DocumentReference, throws an error', () => {
      const geowritebatch = geofirestore.batch();
      failTestOnCaughtError(() => geowritebatch.set(null, {}));
    });

    it('set() successfully adds a document to a collection', async () => {
      const doc = geocollection.doc();
      await doc.firestore.batch().set(doc, validDocumentData()[0]).commit();
      const snapshot = await doc.get();
      expect(snapshot.exists).toBe(true);
      expect(snapshot.data()).toEqual(validGeoDocumentData()[0]);
    });

    it('set() can merge documents', async () => {
      const doc = geocollection.doc();
      await doc.firestore
        .batch()
        .set(doc, validDocumentData()[0], {merge: true})
        .commit();
      await doc.firestore.batch().set(doc, {count: 10}, {merge: true}).commit();
      const snapshot = await doc.get();
      expect(snapshot.exists).toBe(true);
      expect(snapshot.data()).toEqual({
        ...validGeoDocumentData()[0],
        count: 10,
      });
    });

    it('set() writes a document to a collection with a custom key', async () => {
      const doc = geocollection.doc();
      const docData = validDocumentData()[0];
      docData.geopoint = docData.coordinates;
      delete docData.coordinates;

      await doc.firestore
        .batch()
        .set(doc, docData, {customKey: 'geopoint'})
        .commit();
      const snapshot = await doc.get();
      const expectedData = validGeoDocumentData()[0];
      expectedData.geopoint = expectedData.coordinates;
      delete expectedData.coordinates;

      expect(snapshot.exists).toBe(true);
      expect(snapshot.data()).toEqual(expectedData);
    });

    it('set() writes a document to a collection with a custom key defined by the write batch', async () => {
      const doc = geocollection.doc();
      const docData = validDocumentData()[0];
      docData.geopoint = docData.coordinates;
      delete docData.coordinates;

      await doc.firestore.batch('geopoint').set(doc, docData).commit();
      const snapshot = await doc.get();
      const expectedData = validGeoDocumentData()[0];
      expectedData.geopoint = expectedData.coordinates;
      delete expectedData.coordinates;

      expect(snapshot.exists).toBe(true);
      expect(snapshot.data()).toEqual(expectedData);
    });

    it('set() writes a document to a collection with a custom key and not the custom key defined by the write batch', async () => {
      const doc = geocollection.doc();
      const docData = validDocumentData()[0];
      docData.geopoint = docData.coordinates;
      delete docData.coordinates;

      await doc.firestore
        .batch('location')
        .set(doc, docData, {customKey: 'geopoint'})
        .commit();
      const snapshot = await doc.get();
      const expectedData = validGeoDocumentData()[0];
      expectedData.geopoint = expectedData.coordinates;
      delete expectedData.coordinates;

      expect(snapshot.exists).toBe(true);
      expect(snapshot.data()).toEqual(expectedData);
    });
  });

  describe('update():', () => {
    it('update() returns the current GeoWriteBatch given a DocumentReference', async () => {
      const value = await collection.add(validDocumentData()[0]);
      const geowritebatch = geofirestore.batch();
      const update = geowritebatch.update(value, validDocumentData()[1]);
      expect(update).toEqual(geowritebatch);
    });

    it('update() without a GeoDocumentReference or DocumentReference, throws an error', () => {
      const geowritebatch = geofirestore.batch();
      failTestOnCaughtError(() => geowritebatch.update(null, {}));
    });

    it('update() successfully updates a document in a collection', async () => {
      const doc = geocollection.doc();
      await doc.set(validDocumentData()[0]);
      await doc.firestore.batch().update(doc, validDocumentData()[1]).commit();
      const snapshot = await doc.get();
      expect(snapshot.exists).toBe(true);
      expect(snapshot.data()).toEqual(validGeoDocumentData()[1]);
    });

    it('update() updates a document to a collection with a custom key', async () => {
      const docRef = geocollection.doc();
      const dummyDoc = validDocumentData()[0];
      const geopoint = new firebase.firestore.GeoPoint(0, 0);
      const updateData = {geopoint};

      await docRef.set(dummyDoc);
      await docRef.firestore
        .batch()
        .update(docRef, updateData, 'geopoint')
        .commit();
      const snapshot = await docRef.get();
      const snapshotData = snapshot.data();
      const g = snapshotData.g;
      delete snapshotData.g;
      delete dummyDoc.g;

      expect(snapshot.exists).toBe(true);
      expect(snapshotData).toEqual({...dummyDoc, geopoint});
      expect(g.geopoint).toEqual(geopoint);
    });

    it('update() updates a document to a collection with a custom key defined by the write batch', async () => {
      const docRef = geocollection.doc();
      const dummyDoc = validDocumentData()[0];
      const geopoint = new firebase.firestore.GeoPoint(0, 0);
      const updateData = {geopoint};

      await docRef.set(dummyDoc);
      await docRef.firestore
        .batch('geopoint')
        .update(docRef, updateData)
        .commit();
      const snapshot = await docRef.get();
      const snapshotData = snapshot.data();
      const g = snapshotData.g;
      delete snapshotData.g;
      delete dummyDoc.g;

      expect(snapshot.exists).toBe(true);
      expect(snapshotData).toEqual({...dummyDoc, geopoint});
      expect(g.geopoint).toEqual(geopoint);
    });

    it('update() updates a document to a collection with a custom key and not the custom key defined by the write batch', async () => {
      const docRef = geocollection.doc();
      const dummyDoc = validDocumentData()[0];
      const geopoint = new firebase.firestore.GeoPoint(0, 0);
      const updateData = {geopoint};

      await docRef.set(dummyDoc);
      await docRef.firestore
        .batch('location')
        .update(docRef, updateData, 'geopoint')
        .commit();
      const snapshot = await docRef.get();
      const snapshotData = snapshot.data();
      const g = snapshotData.g;
      delete snapshotData.g;
      delete dummyDoc.g;

      expect(snapshot.exists).toBe(true);
      expect(snapshotData).toEqual({...dummyDoc, geopoint});
      expect(g.geopoint).toEqual(geopoint);
    });
  });

  describe('delete():', () => {
    it('delete() returns the current GeoWriteBatch given a GeoDocumentReference', () => {
      const geowritebatch = geofirestore.batch();
      const deleteBatch = geowritebatch.delete(geocollection.doc());
      expect(deleteBatch).toEqual(geowritebatch);
    });

    it('delete() without a GeoDocumentReference or DocumentReference, throws an error', () => {
      const geowritebatch = geofirestore.batch();
      failTestOnCaughtError(() => geowritebatch.delete(null));
    });

    it('delete() successfully deletes a document from a collection', async () => {
      const doc = geocollection.doc();
      await doc.set(validDocumentData()[0]);
      const snapshotBefore = await doc.get();
      expect(snapshotBefore.exists).toBe(true);
      await doc.firestore.batch().delete(doc).commit();
      const snapshotAfter = await doc.get();
      expect(snapshotAfter.exists).toBe(false);
    });
  });
});
