import firebase from 'firebase/compat/app';
import {afterEach, beforeEach, describe, expect, it} from 'vitest';

import {GeoFirestore} from '../src';
import {
  afterEachHelper,
  beforeEachHelper,
  firestore,
  geofirestore,
  invalidFirestores,
  testCollectionName,
} from './common';

describe('GeoFirestore Tests:', () => {
  beforeEach(async () => {
    await beforeEachHelper();
  });

  afterEach(async () => {
    await afterEachHelper();
  });

  describe('Constructor:', () => {
    it('Constructor throws errors given invalid Firestore references', () => {
      invalidFirestores.forEach(invalidFirestore => {
        expect(() => new GeoFirestore(invalidFirestore)).toThrow(
          'Firestore must be an instance of Firestore',
        );
      });
    });

    it('Constructor does not throw errors given valid Firestore reference', () => {
      expect(() => new GeoFirestore(firestore)).not.toThrow();
    });
  });

  describe('native:', () => {
    it('native will return the native Firestore instance', () => {
      const geofirestoreInstance = new GeoFirestore(firestore);
      expect(geofirestoreInstance.native).toBe(firestore);
    });
  });

  describe('batch():', () => {
    it('batch() returns a new GeoWriteBatch based on a Firestore WriteBatch', () => {
      expect(
        new GeoFirestore(firestore).batch().native instanceof
          firebase.firestore.WriteBatch,
      ).toBe(true);
    });
  });

  describe('collection():', () => {
    it('collection() returns a new GeoCollectionReference based on a Firestore CollectionReference', () => {
      expect(
        new GeoFirestore(firestore).collection(testCollectionName).native,
      ).toEqual(firestore.collection(testCollectionName));
    });
  });

  describe('collectionGroup():', () => {
    it('collectionGroup() returns a new GeoQuery based on a Firestore Query', () => {
      expect(
        new GeoFirestore(firestore).collectionGroup(testCollectionName).native,
      ).toEqual(firestore.collectionGroup(testCollectionName));
    });
  });

  describe('doc():', () => {
    it('doc() returns a new GeoDocumentReference based on a Firestore DocumentReference', () => {
      expect(
        new GeoFirestore(firestore).doc(testCollectionName + '/id1').native,
      ).toEqual(firestore.doc(testCollectionName + '/id1'));
    });
  });

  describe('runTransaction():', () => {
    it("runTransaction() doesn't throw an error when a valid `updateFunction` is passed in", async () => {
      await expect(
        geofirestore.runTransaction(() => Promise.resolve(true)),
      ).resolves.toBe(true);
    });

    it('runTransaction() does throw an error when an invalid `updateFunction` is passed in', async () => {
      await expect(
        geofirestore.runTransaction(() => Math as any),
      ).rejects.toBeDefined();
    });
  });
});
