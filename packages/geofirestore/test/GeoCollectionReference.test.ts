import 'firebase/compat/firestore';

import firebase from 'firebase/compat/app';
import {afterEach, beforeEach, describe, expect, it} from 'vitest';

import {GeoCollectionReference} from '../src/GeoCollectionReference';
import {GeoDocumentReference} from '../src/GeoDocumentReference';
import {
  afterEachHelper,
  beforeEachHelper,
  firestore,
  geocollection,
  invalidFirestores,
  invalidGeoFirestoreDocuments,
  invalidObjects,
  testCollectionName,
  validDocumentData,
  wait,
} from './common';

describe('GeoCollectionReference Tests:', () => {
  beforeEach(async () => {
    await beforeEachHelper();
  });

  afterEach(async () => {
    await afterEachHelper();
  });

  describe('Constructor:', () => {
    it('Constructor throws errors given invalid Firestore CollectionReference', () => {
      invalidFirestores.forEach(invalidFirestore => {
        expect(() => new GeoCollectionReference(invalidFirestore)).toThrow(
          'Query must be an instance of a Firestore Query',
        );
      });
    });

    it('Constructor does not throw errors given valid Firestore CollectionReference', () => {
      expect(
        () =>
          new GeoCollectionReference(firestore.collection(testCollectionName)),
      ).not.toThrow();
    });

    it('Constructor does not throw errors given valid Firestore CollectionReference and custom key', () => {
      expect(
        () =>
          new GeoCollectionReference(
            firestore.collection(testCollectionName),
            'geopoint',
          ),
      ).not.toThrow();
    });
  });

  describe('native:', () => {
    it('native will return the native Firestore CollectionReference instance', () => {
      const col = firestore.collection(testCollectionName);
      const geoCollection = new GeoCollectionReference(col);
      expect(geoCollection.native).toBe(col);
    });
  });

  describe('id:', () => {
    it('id will the identifier of a Firestore CollectionReference', () => {
      expect(geocollection.id).toBe(geocollection['_collection'].id);
    });

    it('id will be a sting', () => {
      expect(typeof geocollection.id).toBe('string');
    });
  });

  describe('parent:', () => {
    it('parent will return null if not a subcollection in a document', () => {
      expect(geocollection.parent).toBeNull();
    });

    it('parent will return a GeoDocumentReference if a subcollection in a document', async () => {
      const doc = await geocollection.add({
        coordinates: new firebase.firestore.GeoPoint(0, 0),
      });
      const subCollection = doc.collection('subcollection');
      expect(subCollection.parent).toBeInstanceOf(GeoDocumentReference);
      expect(subCollection.parent.isEqual(doc)).toBe(true);
    });
  });

  describe('path:', () => {
    it('path will return path relative to the root of the database', () => {
      expect(geocollection.path).toBe(testCollectionName);
    });
  });

  describe('add():', () => {
    it('add() does not throw an error when given a valid object', async () => {
      for (const doc of validDocumentData()) {
        await expect(geocollection.add(doc)).resolves.toBeInstanceOf(
          GeoDocumentReference,
        );
      }
    });

    it('add() does throw an error when given an invalid object', () => {
      invalidGeoFirestoreDocuments.forEach(doc => {
        expect(() => geocollection.add(doc)).toThrow();
      });
    });

    it('add() adds a new object to collection', async () => {
      const d1 = await geocollection.add({
        coordinates: new firebase.firestore.GeoPoint(0, 0),
      });
      await wait(100);
      const d2 = await geocollection.doc(d1.id).get();
      expect(d2.exists).toBe(true);
    });

    it('add() does throw an error when given a non object', () => {
      invalidObjects.forEach(invalidObject => {
        expect(() => geocollection.add(invalidObject)).toThrow();
      });
    });

    it('add() adds a new object with a custom key defined by the collection', async () => {
      const geocollectionWithKey = new GeoCollectionReference(
        geocollection.native,
        'geopoint',
      );
      const d1 = await geocollectionWithKey.add({
        geopoint: new firebase.firestore.GeoPoint(0, 0),
      });
      await wait(100);
      const d2 = await geocollectionWithKey.doc(d1.id).get();
      expect(d2.exists).toBe(true);
    });

    it('add() adds a new object using the custom key used during add with a custom key defined by the collection', async () => {
      const geocollectionWithKey = new GeoCollectionReference(
        geocollection.native,
        'geopoint',
      );
      const d1 = await geocollectionWithKey.add(
        {location: new firebase.firestore.GeoPoint(0, 0)},
        'location',
      );
      await wait(100);
      const d2 = await geocollectionWithKey.doc(d1.id).get();
      expect(d2.exists).toBe(true);
    });

    it('add() adds a new object with a custom key', async () => {
      const d1 = await geocollection.add(
        {geopoint: new firebase.firestore.GeoPoint(0, 0)},
        'geopoint',
      );
      await wait(100);
      const d2 = await geocollection.doc(d1.id).get();
      expect(d2.exists).toBe(true);
    });

    it('add() adds a new object with an embedded custom key', async () => {
      const d1 = await geocollection.add(
        {geopoint: {coordinates: new firebase.firestore.GeoPoint(0, 0)}},
        'geopoint.coordinates',
      );
      await wait(100);
      const d2 = await geocollection.doc(d1.id).get();
      expect(d2.exists).toBe(true);
    });
  });

  describe('doc():', () => {
    it('doc() will auto generate an ID if no path is passed', () => {
      const ref = geocollection.doc();
      expect(ref.id.length).toBe(20);
    });

    it('doc() will return a GeoDocumentReference when a path is passed', async () => {
      const doc = await geocollection.add({
        coordinates: new firebase.firestore.GeoPoint(0, 0),
      });
      expect(geocollection.doc(doc.id)).toBeInstanceOf(GeoDocumentReference);
      expect(geocollection.doc(doc.id).isEqual(doc)).toBe(true);
    });
  });
});
