import 'firebase/compat/firestore';

import firebase from 'firebase/compat/app';
import {hash as geohash} from 'geokit';
import {describe, expect, it} from 'vitest';

import {
  boundingBoxBits,
  boundingBoxCoordinates,
  calculateDistance,
  decodeGeoQueryDocumentSnapshotData,
  degreesToRadians,
  geohashQueries,
  geohashQuery,
  metersToLongitudeDegrees,
  toGeoPoint,
  wrapLongitude,
} from '../src/utils';
import {invalidLocations, validGeoDocumentData, validLocations} from './common';

function expectCloseTo(actual: number, expected: number, delta: number): void {
  expect(Math.abs(actual - expected)).toBeLessThanOrEqual(delta);
}

describe('Utils Tests:', () => {
  describe('Bounding box bits:', () => {
    it('boundingBoxBits() must return correct number of bits', () => {
      expect(
        boundingBoxBits(new firebase.firestore.GeoPoint(35, 0), 1000),
      ).toBe(28);
      expect(
        boundingBoxBits(new firebase.firestore.GeoPoint(35.645, 0), 1000),
      ).toBe(27);
      expect(
        boundingBoxBits(new firebase.firestore.GeoPoint(36, 0), 1000),
      ).toBe(27);
      expect(boundingBoxBits(new firebase.firestore.GeoPoint(0, 0), 1000)).toBe(
        28,
      );
      expect(
        boundingBoxBits(new firebase.firestore.GeoPoint(0, -180), 1000),
      ).toBe(28);
      expect(
        boundingBoxBits(new firebase.firestore.GeoPoint(0, 180), 1000),
      ).toBe(28);
      expect(boundingBoxBits(new firebase.firestore.GeoPoint(0, 0), 8000)).toBe(
        22,
      );
      expect(
        boundingBoxBits(new firebase.firestore.GeoPoint(45, 0), 1000),
      ).toBe(27);
      expect(
        boundingBoxBits(new firebase.firestore.GeoPoint(75, 0), 1000),
      ).toBe(25);
      expect(
        boundingBoxBits(new firebase.firestore.GeoPoint(75, 0), 2000),
      ).toBe(23);
      expect(
        boundingBoxBits(new firebase.firestore.GeoPoint(90, 0), 1000),
      ).toBe(1);
      expect(
        boundingBoxBits(new firebase.firestore.GeoPoint(90, 0), 2000),
      ).toBe(1);
    });
  });

  describe('Bounding box coordinates:', () => {
    it('boundingBoxCoordinates() must return correct set of coordinates', () => {
      const result = boundingBoxCoordinates(
        new firebase.firestore.GeoPoint(41.3083, -72.9279),
        1000,
      );
      const expected = [
        toGeoPoint(41.3083, -72.9279),
        toGeoPoint(41.3083, -72.93984310002693),
        toGeoPoint(41.3083, -72.91595689997305),
        toGeoPoint(41.31734371732957, -72.9279),
        toGeoPoint(41.31734371732957, -72.93984310002693),
        toGeoPoint(41.31734371732957, -72.91595689997305),
        toGeoPoint(41.299256282670434, -72.9279),
        toGeoPoint(41.299256282670434, -72.93984310002693),
        toGeoPoint(41.299256282670434, -72.91595689997305),
      ];
      expect(result).toHaveLength(expected.length);
      expect(result).toEqual(expect.arrayContaining(expected));
    });
  });

  describe('Calculate distance:', () => {
    it('calculateDistance() calculates the distance between locations', () => {
      expectCloseTo(
        calculateDistance(
          new firebase.firestore.GeoPoint(90, 180),
          new firebase.firestore.GeoPoint(90, 180),
        ),
        0,
        0,
      );
      expectCloseTo(
        calculateDistance(
          new firebase.firestore.GeoPoint(-90, -180),
          new firebase.firestore.GeoPoint(90, 180),
        ),
        20015,
        1,
      );
      expectCloseTo(
        calculateDistance(
          new firebase.firestore.GeoPoint(-90, -180),
          new firebase.firestore.GeoPoint(-90, 180),
        ),
        0,
        1,
      );
      expectCloseTo(
        calculateDistance(
          new firebase.firestore.GeoPoint(-90, -180),
          new firebase.firestore.GeoPoint(90, -180),
        ),
        20015,
        1,
      );
      expectCloseTo(
        calculateDistance(
          new firebase.firestore.GeoPoint(37.7853074, -122.4054274),
          new firebase.firestore.GeoPoint(78.216667, 15.55),
        ),
        6818,
        1,
      );
      expectCloseTo(
        calculateDistance(
          new firebase.firestore.GeoPoint(38.98719, -77.250783),
          new firebase.firestore.GeoPoint(29.3760648, 47.9818853),
        ),
        10531,
        1,
      );
      expectCloseTo(
        calculateDistance(
          new firebase.firestore.GeoPoint(38.98719, -77.250783),
          new firebase.firestore.GeoPoint(-54.933333, -67.616667),
        ),
        10484,
        1,
      );
      expectCloseTo(
        calculateDistance(
          new firebase.firestore.GeoPoint(29.3760648, 47.9818853),
          new firebase.firestore.GeoPoint(-54.933333, -67.616667),
        ),
        14250,
        1,
      );
      expectCloseTo(
        calculateDistance(
          new firebase.firestore.GeoPoint(-54.933333, -67.616667),
          new firebase.firestore.GeoPoint(-54, -67),
        ),
        111,
        1,
      );
    });

    it('calculateDistance() does not throw errors given valid locations', () => {
      validLocations().forEach(validLocation => {
        expect(() =>
          calculateDistance(
            validLocation,
            new firebase.firestore.GeoPoint(0, 0),
          ),
        ).not.toThrow();
        expect(() =>
          calculateDistance(
            new firebase.firestore.GeoPoint(0, 0),
            validLocation,
          ),
        ).not.toThrow();
      });
    });

    it('calculateDistance() throws errors given invalid locations', () => {
      invalidLocations().forEach(invalidLocation => {
        expect(() =>
          calculateDistance(invalidLocation, [0, 0] as any),
        ).toThrow();
        expect(() =>
          calculateDistance([0, 0] as any, invalidLocation),
        ).toThrow();
      });
    });
  });

  describe('Decodes GeoQueryDocumentSnapshot data:', () => {
    it('decodeGeoQueryDocumentSnapshotData() returns decoded document with no distance given valid data and no center', () => {
      validGeoDocumentData().forEach(doc => {
        const decoded = decodeGeoQueryDocumentSnapshotData(doc);
        expect(decoded.data()).toEqual(doc);
        expect(decoded.distance).toBe(null);
      });
    });

    it('decodeGeoQueryDocumentSnapshotData() returns decoded document with distance given valid data and center', () => {
      validGeoDocumentData().forEach(doc => {
        const center = new firebase.firestore.GeoPoint(0, 0);
        const decoded = decodeGeoQueryDocumentSnapshotData(doc, center);
        const distance = calculateDistance(doc.g.geopoint, center);
        expect(decoded.data()).toEqual(doc);
        expect(decoded.distance).toBe(distance);
      });
    });

    it('decodeGeoQueryDocumentSnapshotData() returns original document and no distance given invalid data and no center', () => {
      validGeoDocumentData().forEach(doc => {
        const decoded = decodeGeoQueryDocumentSnapshotData(doc);
        expect(decoded.data()).toEqual(doc);
        expect(decoded.distance).toBe(null);
      });
    });
  });

  describe('Degrees to radians:', () => {
    it('degreesToRadians() converts degrees to radians', () => {
      expectCloseTo(degreesToRadians(0), 0, 0);
      expectCloseTo(degreesToRadians(45), 0.7854, 4);
      expectCloseTo(degreesToRadians(90), 1.5708, 4);
      expectCloseTo(degreesToRadians(135), 2.3562, 4);
      expectCloseTo(degreesToRadians(180), 3.1416, 4);
      expectCloseTo(degreesToRadians(225), 3.927, 4);
      expectCloseTo(degreesToRadians(270), 4.7124, 4);
      expectCloseTo(degreesToRadians(315), 5.4978, 4);
      expectCloseTo(degreesToRadians(360), 6.2832, 4);
      expectCloseTo(degreesToRadians(-45), -0.7854, 4);
      expectCloseTo(degreesToRadians(-90), -1.5708, 4);
    });

    it('degreesToRadians() throws errors given invalid inputs', () => {
      expect(() => degreesToRadians('' as any)).toThrow();
      expect(() => degreesToRadians('a' as any)).toThrow();
      expect(() => degreesToRadians(true as any)).toThrow();
      expect(() => degreesToRadians(false as any)).toThrow();
      expect(() => degreesToRadians([1] as any)).toThrow();
      expect(() => degreesToRadians({} as any)).toThrow();
      expect(() => degreesToRadians(null)).toThrow();
      expect(() => degreesToRadians(undefined)).toThrow();
    });
  });

  describe('GeoPoint Generation:', () => {
    it('toGeoPoint() does not throw errors given valid coordinates', () => {
      validLocations().forEach(validLocation => {
        expect(() =>
          toGeoPoint(validLocation.latitude, validLocation.latitude),
        ).not.toThrow();
      });
    });

    it('toGeoPoint() throws errors given invalid coordinates', () => {
      invalidLocations().forEach(invalidLocation => {
        expect(() =>
          toGeoPoint(
            invalidLocation.latitude || 900,
            invalidLocation.latitude || 900,
          ),
        ).toThrow();
      });
    });
  });

  describe('Coordinate calculations:', () => {
    it('metersToLongtitudeDegrees calculates correctly', () => {
      expectCloseTo(metersToLongitudeDegrees(1000, 0), 0.008983, 5);
      expectCloseTo(metersToLongitudeDegrees(111320, 0), 1, 5);
      expectCloseTo(metersToLongitudeDegrees(107550, 15), 1, 5);
      expectCloseTo(metersToLongitudeDegrees(96486, 30), 1, 5);
      expectCloseTo(metersToLongitudeDegrees(78847, 45), 1, 5);
      expectCloseTo(metersToLongitudeDegrees(55800, 60), 1, 5);
      expectCloseTo(metersToLongitudeDegrees(28902, 75), 1, 5);
      expectCloseTo(metersToLongitudeDegrees(0, 90), 0, 5);
      expectCloseTo(metersToLongitudeDegrees(1000, 90), 360, 5);
      expectCloseTo(metersToLongitudeDegrees(1000, 89.9999), 360, 5);
      expectCloseTo(metersToLongitudeDegrees(1000, 89.995), 102.594208, 5);
    });

    it('wrapLongitude wraps correctly', () => {
      expectCloseTo(wrapLongitude(0), 0, 6);
      expectCloseTo(wrapLongitude(180), 180, 6);
      expectCloseTo(wrapLongitude(-180), -180, 6);
      expectCloseTo(wrapLongitude(182), -178, 6);
      expectCloseTo(wrapLongitude(270), -90, 6);
      expectCloseTo(wrapLongitude(360), 0, 6);
      expectCloseTo(wrapLongitude(540), -180, 6);
      expectCloseTo(wrapLongitude(630), -90, 6);
      expectCloseTo(wrapLongitude(720), 0, 6);
      expectCloseTo(wrapLongitude(810), 90, 6);
      expectCloseTo(wrapLongitude(-360), 0, 6);
      expectCloseTo(wrapLongitude(-182), 178, 6);
      expectCloseTo(wrapLongitude(-270), 90, 6);
      expectCloseTo(wrapLongitude(-360), 0, 6);
      expectCloseTo(wrapLongitude(-450), -90, 6);
      expectCloseTo(wrapLongitude(-540), 180, 6);
      expectCloseTo(wrapLongitude(-630), 90, 6);
      expectCloseTo(wrapLongitude(1080), 0, 6);
      expectCloseTo(wrapLongitude(-1080), 0, 6);
    });
  });

  describe('Geohash queries:', () => {
    it('Geohash queries must be of the right size', () => {
      expect(geohashQuery('64m9yn96mx', 6)).toEqual(['60', '6h']);
      expect(geohashQuery('64m9yn96mx', 1)).toEqual(['0', 'h']);
      expect(geohashQuery('64m9yn96mx', 10)).toEqual(['64', '65']);
      expect(geohashQuery('6409yn96mx', 11)).toEqual(['640', '64h']);
      expect(geohashQuery('64m9yn96mx', 11)).toEqual(['64h', '64~']);
      expect(geohashQuery('6', 10)).toEqual(['6', '6~']);
      expect(geohashQuery('64z178', 12)).toEqual(['64s', '64~']);
      expect(geohashQuery('64z178', 15)).toEqual(['64z', '64~']);
    });

    it('Queries from geohashQueries must contain points in circle', () => {
      function inQuery(queries: any, hash: any) {
        for (let i = 0; i < queries.length; i++) {
          if (hash >= queries[i][0] && hash < queries[i][1]) {
            return true;
          }
        }
        return false;
      }
      for (let i = 0; i < 200; i++) {
        const centerLat = Math.pow(Math.random(), 5) * 160 - 80;
        const centerLong = Math.pow(Math.random(), 5) * 360 - 180;
        const radius = Math.random() * Math.random() * 100000;
        const degreeRadius = metersToLongitudeDegrees(radius, centerLat);
        const queries = geohashQueries(
          new firebase.firestore.GeoPoint(centerLat, centerLong),
          radius,
        );
        for (let j = 0; j < 1000; j++) {
          const pointLat = Math.max(
            -89.9,
            Math.min(89.9, centerLat + Math.random() * degreeRadius),
          );
          const pointLong = wrapLongitude(
            centerLong + Math.random() * degreeRadius,
          );
          if (
            calculateDistance(
              new firebase.firestore.GeoPoint(centerLat, centerLong),
              new firebase.firestore.GeoPoint(pointLat, pointLong),
            ) <
            radius / 1000
          ) {
            expect(
              inQuery(
                queries,
                geohash({
                  lat: pointLat,
                  lng: pointLong,
                }),
              ),
            ).toBe(true);
          }
        }
      }
    });
  });
});
