import 'firebase/compat/firestore';

import firebase from 'firebase/compat/app';
import {afterEach, beforeEach, describe, expect, it} from 'vitest';

import {GeoCollectionReference} from '../src/GeoCollectionReference';
import {GeoDocumentReference} from '../src/GeoDocumentReference';
import {
  afterEachHelper,
  beforeEachHelper,
  collection,
  geocollection,
  geofirestore,
  invalidFirestores,
  invalidObjects,
  stubDatabase,
  validDocumentData,
  wait,
} from './common';

describe('GeoDocumentReference Tests:', () => {
  beforeEach(async () => {
    await beforeEachHelper();
  });

  afterEach(async () => {
    await afterEachHelper();
  });

  describe('Constructor:', () => {
    it('Constructor does not throw errors given valid Firestore DocumentReference', async () => {
      await stubDatabase();
      const snapshot = await collection.get();
      snapshot.forEach(doc => {
        expect(
          () => new GeoDocumentReference(collection.doc(doc.id)),
        ).not.toThrow();
      });
    });

    it('Constructor throws errors given invalid Firestore DocumentReference', () => {
      invalidFirestores.forEach(invalidFirestore => {
        expect(() => new GeoDocumentReference(invalidFirestore)).toThrow();
      });
    });
  });

  describe('id:', () => {
    it('id identifier of the document within its collection', async () => {
      await stubDatabase();
      const snapshot = await collection.get();
      snapshot.forEach(doc => {
        expect(new GeoDocumentReference(collection.doc(doc.id)).id).toBe(
          doc.id,
        );
      });
    });

    it('id will be a sting', async () => {
      await stubDatabase();
      const snapshot = await collection.get();
      snapshot.forEach(doc => {
        expect(typeof new GeoDocumentReference(collection.doc(doc.id)).id).toBe(
          'string',
        );
      });
    });
  });

  describe('firestore:', () => {
    it('firestore returns the GeoFirestore for the Firestore database', async () => {
      await stubDatabase();
      const snapshot = await collection.get();
      snapshot.forEach(doc => {
        expect(
          new GeoDocumentReference(collection.doc(doc.id)).firestore,
        ).toEqual(geofirestore);
      });
    });
  });

  describe('native:', () => {
    it('native will return the native Firestore DocumentReference instance', () => {
      const doc = collection.doc();
      const geoDoc = new GeoDocumentReference(doc);
      expect(geoDoc.native).toBe(doc);
    });
  });

  describe('onSnapshot:', () => {
    it('onSnapshot returns data', async () => {
      const documentReference = geocollection.doc('loc0');
      await documentReference.set({
        coordinates: new firebase.firestore.GeoPoint(0, 0),
      });
      await new Promise<void>(resolve => {
        const sub = documentReference.onSnapshot(snapshot => {
          sub();
          expect(snapshot.exists).toBe(true);
          resolve();
        });
      });
    });

    it('onSnapshot detects change in data', async () => {
      const documentReference = geocollection.doc('loc0');
      await documentReference.set({
        key: 1,
        coordinates: new firebase.firestore.GeoPoint(0, 0),
      });
      await new Promise<void>(resolve => {
        let called = false;
        const sub = documentReference.onSnapshot(snapshot => {
          if (snapshot.exists) {
            if (snapshot.get('key') === 1) {
              void documentReference.set({key: 2}, {merge: true});
            } else if (snapshot.get('key') === 2) {
              expect(snapshot.get('key')).toBe(2);
              if (!called) {
                called = true;
                sub();
                resolve();
              }
            }
          }
        });
      });
    });
  });

  describe('parent:', () => {
    it('parent will return a reference to the GeoCollection to which this GeoDocumentReference belongs', async () => {
      const doc = await geocollection.add({
        coordinates: new firebase.firestore.GeoPoint(0, 0),
      });
      expect(doc.parent).toBeInstanceOf(GeoCollectionReference);
      expect(doc.parent.id).toBe(geocollection.id);
    });
  });

  describe('path:', () => {
    it('path will return path relative to the root of the database', async () => {
      const doc = await geocollection.add({
        coordinates: new firebase.firestore.GeoPoint(0, 0),
      });
      expect(doc.path).toBe(geocollection.path + '/' + doc.id);
    });
  });

  describe('collection():', () => {
    it('collection() will return a GeoCollectionReference instance that refers to the collection at the specified path', async () => {
      const doc = await geocollection.add({
        coordinates: new firebase.firestore.GeoPoint(0, 0),
      });
      expect(doc.collection(geocollection.path)).toBeInstanceOf(
        GeoCollectionReference,
      );
      expect(doc.collection(geocollection.path).id).toBe(geocollection.id);
    });
  });

  describe('isEqual():', () => {
    it('isEqual() returns true if this GeoDocumentReference is equal to the provided one', async () => {
      await geocollection
        .doc('loc1')
        .set({coordinates: new firebase.firestore.GeoPoint(0, 0)});
      expect(geocollection.doc('loc1').isEqual(geocollection.doc('loc1'))).toBe(
        true,
      );
      expect(geocollection.doc('loc1').isEqual(collection.doc('loc1'))).toBe(
        true,
      );
    });

    it('isEqual() returns false if this GeoDocumentReference is equal to the provided one', async () => {
      await geocollection
        .doc('loc1')
        .set({coordinates: new firebase.firestore.GeoPoint(0, 0)});
      expect(geocollection.doc('loc1').isEqual(geocollection.doc('loc2'))).toBe(
        false,
      );
      expect(geocollection.doc('loc1').isEqual(collection.doc('loc2'))).toBe(
        false,
      );
    });
  });

  describe('set():', () => {
    it('set() does not throw an error when given a valid object', async () => {
      for (const [index, doc] of validDocumentData().entries()) {
        await expect(
          geocollection.doc(`loc${index}`).set(doc),
        ).resolves.not.toThrow();
      }
    });

    it('set() does throw an error when given an invalid object', () => {
      validDocumentData().forEach((_, index) => {
        expect(() => geocollection.doc(`loc${index}`).set(null)).toThrow();
        expect(() =>
          geocollection.doc(`loc${index}`).set({key: 'key'}),
        ).toThrow();
        expect(() => geocollection.doc(`loc${index}`).set(1 as any)).toThrow();
        expect(() =>
          geocollection.doc(`loc${index}`).set(false as any),
        ).toThrow();
      });
    });

    it('set() adds a new object to collection', async () => {
      const documentReference = geocollection.doc('loc1');
      await documentReference.set({
        coordinates: new firebase.firestore.GeoPoint(0, 0),
      });
      const doc = await geocollection.doc('loc1').get();
      expect(doc.exists).toBe(true);
    });

    it('set() does throw an error when given a non object', () => {
      invalidObjects.forEach((invalidObject, index) => {
        expect(() =>
          geocollection.doc(`loc${index}`).set(invalidObject),
        ).toThrow();
      });
    });

    it('set() adds a new object with a custom key', async () => {
      const documentReference = geocollection.doc('loc1');
      await documentReference.set(
        {geopoint: new firebase.firestore.GeoPoint(0, 0)},
        {customKey: 'geopoint'},
      );
      await wait(100);
      const d1 = await documentReference.get();
      const d2 = await geocollection.doc(d1.id).get();
      expect(d2.exists).toBe(true);
    });

    it('set() adds a new object with an embedded custom key', async () => {
      const documentReference = geocollection.doc('loc1');
      await documentReference.set(
        {geopoint: {coordinates: new firebase.firestore.GeoPoint(0, 0)}},
        {customKey: 'geopoint.coordinates'},
      );
      await wait(100);
      const d1 = await documentReference.get();
      const d2 = await geocollection.doc(d1.id).get();
      expect(d2.exists).toBe(true);
    });
  });

  describe('update():', () => {
    it('update() does not throw an error when given a valid object', async () => {
      await stubDatabase();
      const snapshot = await geocollection.get();
      const docs = snapshot.docs.map(
        d => new GeoDocumentReference(collection.doc(d.id)),
      );
      for (const [index, d] of docs.entries()) {
        await expect(d.update({index})).resolves.not.toThrow();
      }
    });

    it('update() does throw an error when given an ivalid object', async () => {
      await stubDatabase();
      const snapshot = await geocollection.get();
      const docs = snapshot.docs.map(
        d => new GeoDocumentReference(collection.doc(d.id)),
      );
      docs.forEach((d, index) => {
        expect(() => d.update(null)).toThrow();
        expect(() => d.update(index as any)).toThrow();
        expect(() => d.update(false as any)).toThrow();
      });
    });

    it('update() updates an existing object in the collection', async () => {
      const documentReference = geocollection.doc('loc1');
      await documentReference.set({
        coordinates: new firebase.firestore.GeoPoint(0, 0),
      });
      await documentReference.update({key: 1});
      const doc = await documentReference.get();
      expect(doc.data()).toEqual({
        g: {
          geohash: '7zzzzzzzzz',
          geopoint: new firebase.firestore.GeoPoint(0, 0),
        },
        coordinates: new firebase.firestore.GeoPoint(0, 0),
        key: 1,
      });
    });
  });

  describe('delete():', () => {
    it('delete() will not throw an error when deleting document', async () => {
      await stubDatabase();
      const snapshot = await geocollection.get();
      const docs = snapshot.docs.map(
        d => new GeoDocumentReference(collection.doc(d.id)),
      );
      for (const d of docs) {
        await expect(d.delete()).resolves.not.toThrow();
      }
    });

    it('delete() will remove document from collection', async () => {
      const documentReference = geocollection.doc('loc1');
      await documentReference.set({
        coordinates: new firebase.firestore.GeoPoint(0, 0),
      });
      const docBefore = await documentReference.get();
      expect(docBefore.exists).toBe(true);
      await documentReference.delete();
      const docAfter = await documentReference.get();
      expect(docAfter.exists).toBe(false);
    });
  });

  describe('get():', () => {
    it('get() returns a document', async () => {
      const documentReference = geocollection.doc('loc1');
      await documentReference.set({
        coordinates: new firebase.firestore.GeoPoint(0, 0),
      });
      const doc = await documentReference.get();
      expect(doc.exists).toBe(true);
      expect(doc.data()).toEqual({
        g: {
          geohash: '7zzzzzzzzz',
          geopoint: new firebase.firestore.GeoPoint(0, 0),
        },
        coordinates: new firebase.firestore.GeoPoint(0, 0),
      });
    });

    it('get() returns a document, when not on web', async () => {
      const documentReference = geocollection.doc('loc0');
      documentReference['_isWeb'] = false;
      await documentReference.set({
        coordinates: new firebase.firestore.GeoPoint(0, 0),
      });
      const doc = await documentReference.get();
      expect(doc.exists).toBe(true);
      expect(doc.data()).toEqual({
        g: {
          geohash: '7zzzzzzzzz',
          geopoint: new firebase.firestore.GeoPoint(0, 0),
        },
        coordinates: new firebase.firestore.GeoPoint(0, 0),
      });
    });

    it('get() returns a document from server (web only)', async () => {
      const documentReference = geocollection.doc('loc1');
      await documentReference.set({
        coordinates: new firebase.firestore.GeoPoint(0, 0),
      });
      const doc = await documentReference.get({source: 'server'});
      expect(doc.exists).toBe(true);
      expect(doc.data()).toEqual({
        g: {
          geohash: '7zzzzzzzzz',
          geopoint: new firebase.firestore.GeoPoint(0, 0),
        },
        coordinates: new firebase.firestore.GeoPoint(0, 0),
      });
    });

    it("get() doesn't returns a document when no document exists", async () => {
      const documentReference = geocollection.doc('loc1');
      const doc = await documentReference.get();
      expect(doc.exists).toBe(false);
      expect(doc.data()).toBeUndefined();
    });
  });
});
