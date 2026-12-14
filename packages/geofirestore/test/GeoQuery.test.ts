import firebase from 'firebase/compat/app';
import {encodeDocumentAdd} from 'geofirestore-core';
import {hash} from 'geokit';
import {afterEach, beforeEach, describe, expect, it} from 'vitest';

import {GeoFirestore} from '../src/GeoFirestore';
import {GeoQuery} from '../src/GeoQuery';
import {
  afterEachHelper,
  beforeEachHelper,
  calculateDistance,
  collection,
  expectDeepMembers,
  firestore,
  generateDocs,
  geocollection,
  invalidFirestores,
  invalidLocations,
  stubDatabase,
  validGeoDocumentData,
} from './common';

describe('GeoQuery Tests:', () => {
  beforeEach(async () => {
    await beforeEachHelper();
  });

  afterEach(async () => {
    await afterEachHelper();
  });

  describe('Constructor:', () => {
    it('Constructor throws errors given invalid Firestore Query', () => {
      invalidFirestores.forEach(invalidFirestore => {
        expect(() => new GeoQuery(invalidFirestore)).toThrow(
          'Query must be an instance of a Firestore Query',
        );
      });
    });

    it('Constructor does not throw errors given valid Firestore Query', () => {
      expect(() => new GeoQuery(collection)).not.toThrow();
    });
  });

  describe('native:', () => {
    it('native will return the native Firestore Query instance', () => {
      const query = collection.where('key', '==', 1);
      const geoQuery = new GeoQuery(query);
      expect(geoQuery.native).toBe(query);
    });
  });

  describe('firestore:', () => {
    it('firestore returns a new GeoFirestore based on a Firestore of GeoQuery', () => {
      expect(new GeoQuery(collection).firestore).toEqual(
        new GeoFirestore(firestore),
      );
    });
  });

  describe('onSnapshot:', () => {
    it('onSnapshot returns data, without any geo related filters', async () => {
      const query = new GeoQuery(collection);
      await stubDatabase();
      await new Promise<void>(resolve => {
        const subscription = query.onSnapshot(snapshot => {
          if (snapshot.size === validGeoDocumentData().length) {
            subscription();
            const result = snapshot.docs.map(d => d.data());
            expectDeepMembers(result, validGeoDocumentData());
            resolve();
          }
        });
      });
    });

    it('onSnapshot returns data, without any geo related filters and with a `where` statement', async () => {
      const query = new GeoQuery(collection);
      await stubDatabase();
      await new Promise<void>(resolve => {
        const subscription = query
          .where('count', '>', 2)
          .onSnapshot(snapshot => {
            subscription();
            const result = snapshot.docs.map(d => d.data());
            expectDeepMembers(
              result,
              validGeoDocumentData().filter(e => e.count > 2),
            );
            resolve();
          });
      });
    });

    it('onSnapshot returns data, with geo related filters', async () => {
      const center = new firebase.firestore.GeoPoint(1, 2);
      const query = new GeoQuery(collection);
      await stubDatabase();
      await new Promise<void>(resolve => {
        const subscription = query
          .near({center, radius: 1000})
          .onSnapshot(snapshot => {
            subscription();
            const result = snapshot.docs.map(d => d.data());
            expectDeepMembers(
              result,
              validGeoDocumentData().filter(
                e => calculateDistance(center, e.g.geopoint) <= 1000,
              ),
            );
            resolve();
          });
      });
    });

    it('onSnapshot returns no data, with geo related filters on an empty area', async () => {
      const center = new firebase.firestore.GeoPoint(-50, -50);
      const query = new GeoQuery(collection);
      await stubDatabase();
      await new Promise<void>(resolve => {
        const subscription = query
          .near({center, radius: 1})
          .onSnapshot(snapshot => {
            subscription();
            expect(snapshot.empty).toBe(true);
            resolve();
          });
      });
    });

    it('onSnapshot returns data, when radius is set to 0 and point exists at exact coordinate', async () => {
      const center = new firebase.firestore.GeoPoint(2, 3);
      const query = new GeoQuery(collection);
      await stubDatabase();
      await new Promise<void>(resolve => {
        const subscription = query
          .near({center, radius: 0})
          .onSnapshot(snapshot => {
            subscription();
            expect(snapshot.size).toBe(1);
            resolve();
          });
      });
    });

    it('onSnapshot returns no data, when radius is set to 0 and no point exists at exact coordinate', async () => {
      const center = new firebase.firestore.GeoPoint(0, 0);
      const query = new GeoQuery(collection);
      await stubDatabase();
      await new Promise<void>(resolve => {
        const subscription = query
          .near({center, radius: 0})
          .onSnapshot(snapshot => {
            subscription();
            expect(snapshot.size).toBe(0);
            resolve();
          });
      });
    });

    it('onSnapshot updates when a new document, that matches the query, is added to collection', async () => {
      const center = new firebase.firestore.GeoPoint(-50, -50);
      const doc = geocollection.doc();
      let runOnce = false;
      const query = new GeoQuery(collection);
      await stubDatabase();
      await new Promise<void>(resolve => {
        const subscription = query
          .near({center, radius: 1})
          .onSnapshot(snapshot => {
            if (!runOnce) {
              runOnce = true;
              setTimeout(() => {
                void doc.set({coordinates: center});
              }, 100);
            } else {
              subscription();
              const result = snapshot.docs.map(d => d.data());
              expectDeepMembers(result, [
                {
                  g: {
                    geohash: hash({
                      lat: center.latitude,
                      lng: center.longitude,
                    }),
                    geopoint: center,
                  },
                  coordinates: center,
                },
              ]);
              resolve();
            }
          });
      });
    });

    it('onSnapshot updates when a document, that belongs in the query, is removed from collection', async () => {
      const doc = validGeoDocumentData()[0];
      let runOnce = false;
      const query = new GeoQuery(collection);
      await stubDatabase();
      await new Promise<void>(resolve => {
        const subscription = query
          .near({center: doc.coordinates, radius: 0.1})
          .onSnapshot(snapshot => {
            if (!runOnce) {
              runOnce = true;
              expect(snapshot.empty).toBe(false);
              expect(snapshot.docChanges().length).toBe(1);
              expect(snapshot.docChanges()[0].type).toBe('added');
              setTimeout(() => {
                void geocollection.doc('loc0').delete();
              }, 100);
            } else {
              subscription();
              expect(snapshot.empty).toBe(true);
              expect(snapshot.docChanges().length).toBe(1);
              expect(snapshot.docChanges()[0].type).toBe('removed');
              resolve();
            }
          });
      });
    });

    it("onSnapshot docChanges() returns an array of the 'added' docs as well as their index and `type`", async () => {
      const query = new GeoQuery(collection);
      await stubDatabase();
      await new Promise<void>(resolve => {
        const subscription = query.onSnapshot(snapshot => {
          subscription();
          snapshot.docChanges().forEach((doc, index) => {
            expect(doc.newIndex).toBe(index);
            expect(doc.oldIndex).toBe(-1);
            expect(doc.type).toBe('added');
          });
          resolve();
        });
      });
    });

    it("onSnapshot docChanges() returns an geofiltered array of the 'added' docs as well as their index and `type`", async () => {
      const query = new GeoQuery(collection);
      const radius = 100;
      const generatedData = generateDocs();
      const generatedDataFiltered = generatedData.filter(
        doc => doc.distance <= radius,
      );
      await stubDatabase(generatedData);
      await new Promise<void>(resolve => {
        const subscription = query
          .near({center: new firebase.firestore.GeoPoint(0, 0), radius})
          .onSnapshot(snapshot => {
            subscription();
            expect(snapshot.size).toBe(generatedDataFiltered.length);
            snapshot.docChanges().forEach((doc, index) => {
              expect(doc.newIndex).toBe(index);
              expect(doc.oldIndex).toBe(-1);
              expect(doc.type).toBe('added');
            });
            resolve();
          });
      });
    });

    it('onSnapshot returns n amount of documents when a `limit(n)` is applied', async () => {
      const query = new GeoQuery(collection);
      const n = Math.floor(Math.random() * 99) + 1;
      const generatedData = generateDocs();
      await stubDatabase(generatedData);
      await new Promise<void>(resolve => {
        const subscription = query.limit(n).onSnapshot(snapshot => {
          subscription();
          expect(snapshot.size).toBe(n);
          resolve();
        });
      });
    });

    it('onSnapshot returns n amount of geofiltered documents when a `limit(n)` is applied', async () => {
      const query = new GeoQuery(collection);
      const n = Math.floor(Math.random() * 99) + 1;
      const generatedData = generateDocs();
      const dummyLimitedData = generatedData
        .map(doc => encodeDocumentAdd(doc))
        .sort((a, b) => a.distance - b.distance)
        .slice(0, n);
      await stubDatabase(generatedData);
      await new Promise<void>(resolve => {
        const subscription = query
          .limit(n)
          .near({center: new firebase.firestore.GeoPoint(0, 0), radius: 1000})
          .onSnapshot(snapshot => {
            subscription();
            const result = snapshot.docs.map(d => d.data());
            expect(snapshot.size).toBe(n);
            expectDeepMembers(result, dummyLimitedData);
            resolve();
          });
      });
    });
  });

  describe('get():', () => {
    it('get() returns data, without any geo related filters', async () => {
      const query = new GeoQuery(collection);
      await stubDatabase();
      const data = await query.get();
      const result = data.docs.map(d => d.data());
      expectDeepMembers(result, validGeoDocumentData());
    });

    it('get() returns data, without any geo related filters and with a `where` statement', async () => {
      const query = new GeoQuery(collection);
      await stubDatabase();
      const snapshot = await query.where('count', '>', 2).get();
      const result = snapshot.docs.map(d => d.data());
      expectDeepMembers(
        result,
        validGeoDocumentData().filter(e => e.count > 2),
      );
    });

    it('get() returns data, with geo related filters', async () => {
      const center = new firebase.firestore.GeoPoint(1, 2);
      const query = new GeoQuery(collection);
      await stubDatabase();
      const snapshot = await query.near({center, radius: 1000}).get();
      const result = snapshot.docs.map(d => d.data());
      expectDeepMembers(
        result,
        validGeoDocumentData().filter(
          e => calculateDistance(center, e.g.geopoint) <= 1000,
        ),
      );
    });

    it('get() returns data, when radius is set to 0 and point exists at exact coordinate', async () => {
      const center = new firebase.firestore.GeoPoint(2, 3);
      const query = new GeoQuery(collection);
      await stubDatabase();
      const snapshot = await query.near({center, radius: 0}).get();
      expect(snapshot.size).toBe(1);
    });

    it('get() returns no data, when radius is set to 0 and no point exists at exact coordinate', async () => {
      const center = new firebase.firestore.GeoPoint(0, 0);
      const query = new GeoQuery(collection);
      await stubDatabase();
      const snapshot = await query.near({center, radius: 0}).get();
      expect(snapshot.size).toBe(0);
    });

    it("get() docChanges() returns an array of the 'added' docs as well as their index and `type`", async () => {
      const query = new GeoQuery(collection);
      await stubDatabase();
      const snapshot = await query.get();
      const docChanges = snapshot.docChanges();
      const docs = docChanges.map(doc => doc.doc.data());
      expect(docChanges.length).toBe(validGeoDocumentData().length);
      expectDeepMembers(docs, validGeoDocumentData());
      docChanges.forEach((doc, index) => {
        expect(doc.newIndex).toBe(index);
        expect(doc.oldIndex).toBe(-1);
        expect(doc.type).toBe('added');
      });
    });

    it("get() docChanges() returns an geofiltered array of the 'added' docs as well as their index and `type`", async () => {
      const query = new GeoQuery(collection);
      const radius = 100;
      const generatedData = generateDocs();
      const generatedDataFiltered = generatedData.filter(
        doc => doc.distance <= radius,
      );
      await stubDatabase(generatedData);
      const snapshot = await query
        .near({center: new firebase.firestore.GeoPoint(0, 0), radius})
        .get();
      expect(snapshot.size).toBe(generatedDataFiltered.length);
      snapshot.docChanges().forEach((doc, index) => {
        expect(doc.newIndex).toBe(index);
        expect(doc.oldIndex).toBe(-1);
        expect(doc.type).toBe('added');
      });
    });

    it('get() returns data, when not on web', async () => {
      const query = new GeoQuery(collection);
      await stubDatabase();
      query['_isWeb'] = false;
      const snapshot = await query.get();
      const result = snapshot.docs.map(d => d.data());
      expectDeepMembers(result, validGeoDocumentData());
    });

    it('get() returns data, with geo related filters, when not on web', async () => {
      const center = new firebase.firestore.GeoPoint(1, 2);
      let query = new GeoQuery(collection);
      await stubDatabase();
      query = query.near({center, radius: 1000});
      query['_isWeb'] = false;
      const snapshot = await query.get();
      const result = snapshot.docs.map(d => d.data());
      expectDeepMembers(
        result,
        validGeoDocumentData().filter(
          e => calculateDistance(center, e.g.geopoint) <= 1000,
        ),
      );
    });

    it('get() returns data from server (web only)', async () => {
      const query = new GeoQuery(collection);
      await stubDatabase();
      const snapshot = await query.get({source: 'server'});
      const result = snapshot.docs.map(d => d.data());
      expectDeepMembers(result, validGeoDocumentData());
    });

    it('get() returns data, with geo related filters from server (web only)', async () => {
      const center = new firebase.firestore.GeoPoint(1, 2);
      const query = new GeoQuery(collection);
      await stubDatabase();
      const snapshot = await query
        .near({center, radius: 1000})
        .get({source: 'server'});
      const result = snapshot.docs.map(d => d.data());
      expectDeepMembers(
        result,
        validGeoDocumentData().filter(
          e => calculateDistance(center, e.g.geopoint) <= 1000,
        ),
      );
    });

    it('get() returns n amount of documents when a `limit(n)` is applied', async () => {
      const query = new GeoQuery(collection);
      const n = Math.floor(Math.random() * 99) + 1;
      const generatedData = generateDocs();
      await stubDatabase(generatedData);
      const snapshot = await query.limit(n).get();
      expect(snapshot.size).toBe(n);
    });

    it('get() returns n amount of geofiltered documents when a `limit(n)` is applied', async () => {
      const query = new GeoQuery(collection);
      const n = Math.floor(Math.random() * 99) + 1;
      const generatedData = generateDocs();
      const dummyLimitedData = generatedData
        .sort((a, b) => a.distance - b.distance)
        .slice(0, n)
        .map(doc => encodeDocumentAdd(doc));
      await stubDatabase(generatedData);
      const snapshot = await query
        .limit(n)
        .near({center: new firebase.firestore.GeoPoint(0, 0), radius: 1000})
        .get();
      const result = snapshot.docs.map(d => d.data());
      expect(snapshot.size).toBe(n);
      expectDeepMembers(result, dummyLimitedData);
    });
  });

  describe('near():', () => {
    it('near() does not throw an error with valid arguments', () => {
      const query = new GeoQuery(collection);
      expect(() =>
        query.near({
          center: new firebase.firestore.GeoPoint(0, 0),
          radius: 100,
        }),
      ).not.toThrow();
    });

    it('near() throws error with missing argument', () => {
      const query = new GeoQuery(collection);
      expect(() =>
        query.near({center: new firebase.firestore.GeoPoint(1, 1)}),
      ).toThrow();
      expect(() => query.near({radius: 500})).toThrow();
    });

    it('near() throws error with no arguments', () => {
      const query = new GeoQuery(collection);
      expect(() => (query.near as () => GeoQuery)()).toThrow();
    });

    it('near() throws error with invalid arguments', () => {
      const query = new GeoQuery(collection);
      expect(() => query.near({})).toThrow();
      invalidLocations.forEach(loc => {
        expect(() => query.near({center: loc, radius: loc})).toThrow();
        expect(() => query.near({center: loc})).toThrow();
        expect(() => query.near({radius: loc})).toThrow();
      });
    });
  });

  describe('where():', () => {
    it('where() does not throw an error with valid arguments', () => {
      const query = new GeoQuery(collection);
      expect(() => query.where('count', '>', '2')).not.toThrow();
    });

    it('where() throws error with no arguments', () => {
      const query = new GeoQuery(collection);
      expect(() => (query.where as () => GeoQuery)()).toThrow();
    });

    it('where() throws error with invalid arguments', () => {
      const query = new GeoQuery(collection);
      expect(() =>
        (query.where as (a: string, b: string, c: number) => any)(
          'count',
          'as',
          12,
        ).then((): null => null),
      ).toThrow();
    });
  });

  describe('limit():', () => {
    it('limit() does not throw an error with valid arguments', () => {
      const query = new GeoQuery(collection);
      [1, 50, 233, 0.9].forEach(limit => {
        expect(() => query.limit(limit)).not.toThrow();
      });
    });

    it('limit() throws error with no arguments', () => {
      const query = new GeoQuery(collection);
      expect(() => (query.limit as () => GeoQuery)()).toThrow();
    });

    it('limit() throws error with invalid arguments', () => {
      const query = new GeoQuery(collection);
      [query, '50', null, () => {}, {}].forEach(limit => {
        expect(() => query.limit(limit as any)).toThrow();
      });
    });
  });

  describe('near().where():', () => {
    it('near().where() does not throw an error with valid arguments', () => {
      const query = new GeoQuery(collection);
      expect(() =>
        query
          .near({center: new firebase.firestore.GeoPoint(0, 0), radius: 100})
          .where('count', '==', 0),
      ).not.toThrow();
    });

    it('near().where() does throw an error with missing arguments', () => {
      const query = new GeoQuery(collection);
      expect(() =>
        query
          .near({center: new firebase.firestore.GeoPoint(1, 1)})
          .where('count', '>', 0),
      ).toThrow();
      expect(() => query.near({radius: 500}).where('count', '<=', 0)).toThrow();
      expect(() =>
        query.near({radius: 500}).where('array', 'array-contains', 'one'),
      ).toThrow();
    });
  });
});
