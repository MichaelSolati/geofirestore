import {afterEach, beforeEach, describe, expect, it} from 'vitest';

import {GeoDocumentReference} from '../src/GeoDocumentReference';
import {GeoDocumentSnapshot} from '../src/GeoDocumentSnapshot';
import {
  afterEachHelper,
  beforeEachHelper,
  collection,
  geocollection,
  invalidFirestores,
  stubDatabase,
  validGeoDocumentData,
} from './common';

describe('GeoDocumentSnapshot Tests:', () => {
  beforeEach(async () => {
    await beforeEachHelper();
  });

  afterEach(async () => {
    await afterEachHelper();
  });

  describe('Constructor:', () => {
    it('Constructor does not throw errors given valid Firestore DocumentSnapshot', async () => {
      await stubDatabase();
      const snapshot = await collection.doc('loc0').get();
      expect(() => new GeoDocumentSnapshot(snapshot)).not.toThrow();
    });

    it('Constructor throws errors given invalid Firestore DocumentSnapshot', () => {
      invalidFirestores.forEach(invalid => {
        expect(() => new GeoDocumentSnapshot(invalid)).toThrow();
      });
    });
  });

  describe('native:', () => {
    it('native will return the native Firestore DocumentSnapshot instance', async () => {
      await stubDatabase();
      const snapshot = await collection.doc('loc0').get();
      const geodocumentsnapshot = new GeoDocumentSnapshot(snapshot);
      expect(geodocumentsnapshot.native).toBe(snapshot);
    });
  });

  describe('exists:', () => {
    it('exists returns true if document exists', async () => {
      await stubDatabase();
      const snapshot = await geocollection.doc('loc0').get();
      expect(snapshot.exists).toBe(true);
    });

    it('exists returns false if document does not exists', async () => {
      const snapshot = await geocollection.doc('loc0').get();
      expect(snapshot.exists).toBe(false);
    });
  });

  describe('id:', () => {
    it('id will be a sting', async () => {
      await stubDatabase();
      const snapshot = await geocollection.doc('loc0').get();
      expect(typeof snapshot.id).toBe('string');
    });

    it('id returned matches id of doc', async () => {
      await stubDatabase();
      const snapshot = await geocollection.doc('loc0').get();
      expect(snapshot.id).toBe('loc0');
    });
  });

  describe('ref:', () => {
    it('ref returns a GeoDocumentReference', async () => {
      await stubDatabase();
      const snapshot = await geocollection.doc('loc0').get();
      expect(snapshot.ref).toBeInstanceOf(GeoDocumentReference);
    });

    it('ref returns a GeoDocumentReference of the selected document', async () => {
      await stubDatabase();
      const geoQuerySnapshot = await geocollection.doc('loc0').get();
      const snapshot = await collection.doc('loc0').get();
      expect(geoQuerySnapshot.ref.isEqual(snapshot.ref)).toBe(true);
    });
  });

  describe('data():', () => {
    it('data() returns document', async () => {
      await stubDatabase();
      const snapshot = await geocollection.doc('loc0').get();
      expect(snapshot.data()).toEqual(validGeoDocumentData()[0]);
    });

    it('data() returns document when given SnapshotOptions', async () => {
      await stubDatabase();
      const snapshot = await geocollection.doc('loc0').get();
      expect(snapshot.data({serverTimestamps: 'estimate'})).toEqual(
        validGeoDocumentData()[0],
      );
    });

    it('data() does not throw error when given SnapshotOptions', async () => {
      await stubDatabase();
      const snapshot = await geocollection.doc('loc0').get();
      expect(() => snapshot.data({serverTimestamps: 'estimate'})).not.toThrow();
    });
  });

  describe('get():', () => {
    it('get() returns field of document', async () => {
      await stubDatabase();
      const snapshot = await geocollection.doc('loc0').get();
      Object.getOwnPropertyNames(validGeoDocumentData()[0]).forEach(
        property => {
          expect(snapshot.get(property)).toEqual(
            validGeoDocumentData()[0][property],
          );
        },
      );
    });

    it('get() returns field of document when given SnapshotOptions', async () => {
      await stubDatabase();
      const snapshot = await geocollection.doc('loc0').get();
      Object.getOwnPropertyNames(validGeoDocumentData()[0]).forEach(
        property => {
          expect(
            snapshot.get(property, {serverTimestamps: 'estimate'}),
          ).toEqual(validGeoDocumentData()[0][property]);
        },
      );
    });

    it('get() does not throw error when given SnapshotOptions', async () => {
      await stubDatabase();
      const snapshot = await geocollection.doc('loc0').get();
      Object.getOwnPropertyNames(validGeoDocumentData()[0]).forEach(
        property => {
          expect(() =>
            snapshot.get(property, {serverTimestamps: 'estimate'}),
          ).not.toThrow();
        },
      );
    });
  });

  describe('isEqual:', () => {
    it('isEqual() returns true when given corresponding DocumentSnapshot', async () => {
      await stubDatabase();
      const snapshot = await geocollection.doc('loc0').get();
      expect(snapshot.isEqual(snapshot['_snapshot'])).toBe(true);
    });

    it('isEqual() returns true when given same GeoDocumentSnapshot', async () => {
      await stubDatabase();
      const snapshot = await geocollection.doc('loc0').get();
      expect(snapshot.isEqual(snapshot)).toBe(true);
    });

    it('isEqual() returns false when given non-corresponding DocumentSnapshot', async () => {
      await stubDatabase();
      const snapshotDoc0 = await geocollection.doc('loc0').get();
      const snapshot = await collection.doc('loc1').get();
      expect(snapshotDoc0.isEqual(snapshot)).toBe(false);
    });

    it('isEqual() returns false when given different GeoDocumentSnapshot', async () => {
      await stubDatabase();
      const snapshotDoc0 = await geocollection.doc('loc0').get();
      const snapshot = await geocollection.doc('loc1').get();
      expect(snapshotDoc0.isEqual(snapshot)).toBe(false);
    });
  });
});
