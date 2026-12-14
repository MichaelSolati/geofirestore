import firebase from 'firebase/compat/app';
import {afterEach, beforeEach, describe, expect, it} from 'vitest';

import {GeoTransaction} from '../src';
import {
  afterEachHelper,
  beforeEachHelper,
  collection,
  geocollection,
  geofirestore,
  invalidFirestores,
  stubDatabase,
  validGeoDocumentData,
  wait,
} from './common';

describe('GeoTransaction Tests:', () => {
  beforeEach(async () => {
    await beforeEachHelper();
  });

  afterEach(async () => {
    await afterEachHelper();
  });

  describe('Constructor:', () => {
    it('Constructor throws errors given invalid Firestore Transaction references', () => {
      invalidFirestores.forEach(invalid => {
        expect(() => new GeoTransaction(invalid)).toThrow(
          'Transaction must be an instance of a Firestore Transaction',
        );
      });
    });

    it('Constructor does not throw errors given valid Firestore Transaction reference', async () => {
      await expect(
        geofirestore.runTransaction(transaction => {
          new GeoTransaction(transaction);
          return Promise.resolve(true);
        }),
      ).resolves.toBe(true);
    });

    it('Constructor does not throw errors given valid Firestore Transaction reference and custom key', async () => {
      await expect(
        geofirestore.runTransaction(transaction => {
          new GeoTransaction(transaction, 'geopoint');
          return Promise.resolve(true);
        }),
      ).resolves.toBe(true);
    });
  });

  describe('native:', () => {
    it('native will return the native Firestore Transaction instance', async () => {
      await geofirestore.runTransaction(transaction => {
        const geotransaction = new GeoTransaction(transaction);
        expect(geotransaction.native).toBe(transaction);
        return Promise.resolve(true);
      });
    });
  });

  describe('delete():', () => {
    it('delete() removes a document from a Firestore collection when given a GeoDocumentReference', async () => {
      const docRef = geocollection.doc('loc0');
      await stubDatabase();
      await geofirestore.runTransaction(async transaction => {
        const geotransaction = new GeoTransaction(transaction);
        const doc = await geotransaction.get(docRef);
        expect(doc.exists).toBe(true);
        geotransaction.delete(docRef);
      });
      await wait();
      const doc = await docRef.get();
      expect(doc.exists).toBe(false);
    });

    it('delete() removes a document from a Firestore collection when given a DocumentReference', async () => {
      const docRef = collection.doc('loc0');
      await stubDatabase();
      await geofirestore.runTransaction(async transaction => {
        const geotransaction = new GeoTransaction(transaction);
        const doc = await geotransaction.get(docRef);
        expect(doc.exists).toBe(true);
        geotransaction.delete(docRef);
      });
      await wait();
      const doc = await docRef.get();
      expect(doc.exists).toBe(false);
    });
  });

  describe('get():', () => {
    it('get() reads a document from a Firestore collection when given a GeoDocumentReference', async () => {
      const dummyDoc = validGeoDocumentData()[0];
      const docRef = geocollection.doc('loc0');
      await stubDatabase();
      await geofirestore.runTransaction(async transaction => {
        const geotransaction = new GeoTransaction(transaction);
        const doc = await geotransaction.get(docRef);
        expect(doc.exists).toBe(true);
        expect(doc.data()).toEqual(dummyDoc);
        geotransaction.update(docRef, dummyDoc);
      });
    });

    it('get() reads a document from a Firestore collection when given a DocumentReference', async () => {
      const dummyDoc = validGeoDocumentData()[0];
      const docRef = collection.doc('loc0');
      await stubDatabase();
      await geofirestore.runTransaction(async transaction => {
        const geotransaction = new GeoTransaction(transaction);
        const doc = await geotransaction.get(docRef);
        expect(doc.exists).toBe(true);
        expect(doc.data()).toEqual(dummyDoc);
        geotransaction.update(docRef, dummyDoc);
      });
    });
  });

  describe('set():', () => {
    it('set() writes to a document from a Firestore collection when given a GeoDocumentReference', async () => {
      const dummyDoc = validGeoDocumentData()[0];
      const dummyDoc2 = validGeoDocumentData()[1];
      const docRef = geocollection.doc('loc0');
      await stubDatabase();
      await geofirestore.runTransaction(async transaction => {
        const geotransaction = new GeoTransaction(transaction);
        const doc = await geotransaction.get(docRef);
        expect(doc.exists).toBe(true);
        expect(doc.data()).toEqual(dummyDoc);
        geotransaction.set(docRef, dummyDoc2);
      });
      await wait();
      const doc = await docRef.get();
      expect(doc.exists).toBe(true);
      expect(doc.data()).toEqual(dummyDoc2);
    });

    it('set() writes to a document from a Firestore collection when given a DocumentReference', async () => {
      const dummyDoc = validGeoDocumentData()[0];
      const dummyDoc2 = validGeoDocumentData()[1];
      const docRef = collection.doc('loc0');
      await stubDatabase();
      await geofirestore.runTransaction(async transaction => {
        const geotransaction = new GeoTransaction(transaction);
        const doc = await geotransaction.get(docRef);
        expect(doc.exists).toBe(true);
        expect(doc.data()).toEqual(dummyDoc);
        geotransaction.set(docRef, dummyDoc2);
      });
      await wait();
      const doc = await docRef.get();
      expect(doc.exists).toBe(true);
      expect(doc.data()).toEqual(dummyDoc2);
    });
  });

  describe('update():', () => {
    it('update() writes to a document from a Firestore collection when given a GeoDocumentReference', async () => {
      const dummyDoc = validGeoDocumentData()[0];
      const dummyDoc2 = validGeoDocumentData()[1];
      const docRef = geocollection.doc('loc0');
      await stubDatabase();
      await geofirestore.runTransaction(async transaction => {
        const geotransaction = new GeoTransaction(transaction);
        const doc = await geotransaction.get(docRef);
        expect(doc.exists).toBe(true);
        expect(doc.data()).toEqual(dummyDoc);
        geotransaction.update(docRef, dummyDoc2);
      });
      await wait();
      const doc = await docRef.get();
      expect(doc.exists).toBe(true);
      expect(doc.data()).toEqual(dummyDoc2);
    });

    it('update() writes to a document from a Firestore collection when given a DocumentReference', async () => {
      const dummyDoc = validGeoDocumentData()[0];
      const dummyDoc2 = validGeoDocumentData()[1];
      const docRef = collection.doc('loc0');
      await stubDatabase();
      await geofirestore.runTransaction(async transaction => {
        const geotransaction = new GeoTransaction(transaction);
        const doc = await geotransaction.get(docRef);
        expect(doc.exists).toBe(true);
        expect(doc.data()).toEqual(dummyDoc);
        geotransaction.update(docRef, dummyDoc2);
      });
      await wait();
      const doc = await docRef.get();
      expect(doc.exists).toBe(true);
      expect(doc.data()).toEqual(dummyDoc2);
    });

    it('update() fails if no document existed before', async () => {
      const dummyDoc = validGeoDocumentData()[0];
      const docRef = geocollection.doc('loc0');
      await expect(
        geofirestore.runTransaction(async transaction => {
          const geotransaction = new GeoTransaction(transaction);
          const doc = await geotransaction.get(docRef);
          expect(doc.exists).toBe(false);
          geotransaction.update(docRef, dummyDoc);
        }),
      ).rejects.toBeDefined();
    });

    it('update() updates document with a custom key', async () => {
      const docRef = geocollection.doc('loc0');
      const dummyDoc = validGeoDocumentData()[0];
      const geopoint = new firebase.firestore.GeoPoint(0, 0);
      const updateData = {geopoint};

      await stubDatabase();
      await geofirestore.runTransaction(async transaction => {
        const geotransaction = new GeoTransaction(transaction);
        const doc = await geotransaction.get(docRef);
        expect(doc.exists).toBe(true);
        expect(doc.data()).toEqual(dummyDoc);
        geotransaction.update(docRef, updateData, 'geopoint');
      });
      await wait();
      const doc = await docRef.get();
      const docData = doc.data();
      const g = docData.g;
      delete docData.g;
      delete dummyDoc.g;

      expect(doc.exists).toBe(true);
      expect(docData).toEqual({...dummyDoc, geopoint});
      expect(g.geopoint).toEqual(geopoint);
    });

    it('update() updates document with a custom key defined by the transaction', async () => {
      const docRef = geocollection.doc('loc0');
      const dummyDoc = validGeoDocumentData()[0];
      const geopoint = new firebase.firestore.GeoPoint(0, 0);
      const updateData = {geopoint};

      await stubDatabase();
      await geofirestore.runTransaction(async transaction => {
        const geotransaction = new GeoTransaction(transaction, 'geopoint');
        const doc = await geotransaction.get(docRef);
        expect(doc.exists).toBe(true);
        expect(doc.data()).toEqual(dummyDoc);
        geotransaction.update(docRef, updateData);
      });
      await wait();
      const doc = await docRef.get();
      const docData = doc.data();
      const g = docData.g;
      delete docData.g;
      delete dummyDoc.g;

      expect(doc.exists).toBe(true);
      expect(docData).toEqual({...dummyDoc, geopoint});
      expect(g.geopoint).toEqual(geopoint);
    });

    it('update() updates document with a custom key and not the custom key defined by the transaction', async () => {
      const docRef = geocollection.doc('loc0');
      const dummyDoc = validGeoDocumentData()[0];
      const geopoint = new firebase.firestore.GeoPoint(0, 0);
      const updateData = {geopoint};

      await stubDatabase();
      await geofirestore.runTransaction(async transaction => {
        const geotransaction = new GeoTransaction(transaction, 'location');
        const doc = await geotransaction.get(docRef);
        expect(doc.exists).toBe(true);
        expect(doc.data()).toEqual(dummyDoc);
        geotransaction.update(docRef, updateData, 'geopoint');
      });
      await wait();
      const doc = await docRef.get();
      const docData = doc.data();
      const g = docData.g;
      delete docData.g;
      delete dummyDoc.g;

      expect(doc.exists).toBe(true);
      expect(docData).toEqual({...dummyDoc, geopoint});
      expect(g.geopoint).toEqual(geopoint);
    });
  });
});
