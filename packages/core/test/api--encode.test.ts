import {hash} from 'geokit';
import {describe, expect, it} from 'vitest';

import {
  encodeDocumentAdd,
  encodeDocumentSet,
  encodeDocumentUpdate,
  encodeGeoDocument,
} from '../src/api/encode';
import {invalidDocumentData, validDocumentData} from './common';

describe('Encode Tests:', () => {
  describe('Encode Document Add:', () => {
    it('encodeDocumentAdd() encodes DocumentData with `coordinates` field for GeoPoint', () => {
      validDocumentData().forEach(data => {
        const geohash = hash({
          lat: data.coordinates.latitude,
          lng: data.coordinates.longitude,
        });
        const doc = {
          ...data,
          g: {
            geohash,
            geopoint: data.coordinates,
          },
        };
        expect(encodeDocumentAdd(data)).toEqual(doc);
      });
    });

    it('encodeDocumentAdd() encodes DocumentData with custom field', () => {
      validDocumentData().forEach(data => {
        data.geopoint = data.coordinates;
        delete data.coordinates;
        const geohash = hash({
          lat: data.geopoint.latitude,
          lng: data.geopoint.longitude,
        });
        const doc = {
          ...data,
          g: {
            geohash,
            geopoint: data.geopoint,
          },
        };
        expect(encodeDocumentAdd(data, 'geopoint')).toEqual(doc);
      });
    });

    it('encodeDocumentAdd() throws error with invalid document', () => {
      invalidDocumentData().forEach(data => {
        expect(() => encodeDocumentAdd(data)).toThrow();
      });
    });
  });

  describe('Encode Document Set:', () => {
    it('encodeDocumentSet() encodes DocumentData with `coordinates` field for GeoPoint', () => {
      validDocumentData().forEach(data => {
        const geohash = hash({
          lat: data.coordinates.latitude,
          lng: data.coordinates.longitude,
        });
        const doc = {
          ...data,
          g: {
            geohash,
            geopoint: data.coordinates,
          },
        };
        expect(encodeDocumentSet(data)).toEqual(doc);
      });
    });

    it('encodeDocumentSet() encodes DocumentData with custom field for GeoPoint', () => {
      validDocumentData().forEach(data => {
        data.geopoint = data.coordinates;
        delete data.coordinates;
        const geohash = hash({
          lat: data.geopoint.latitude,
          lng: data.geopoint.longitude,
        });
        const doc = {
          ...data,
          g: {
            geohash,
            geopoint: data.geopoint,
          },
        };
        expect(
          encodeDocumentSet(data, {
            customKey: 'geopoint',
          }),
        ).toEqual(doc);
      });
    });

    it('encodeDocumentSet() encodes DocumentData with no GeoPoint', () => {
      validDocumentData().forEach(data => {
        delete data.coordinates;
        expect(encodeDocumentSet(data, {merge: true})).toEqual(data);
      });
    });

    it('encodeDocumentSet() throws error with invalid document', () => {
      invalidDocumentData().forEach(data => {
        expect(() => encodeDocumentSet(data)).toThrow();
      });
    });
  });

  describe('Encode Document Update:', () => {
    it('encodeDocumentUpdate() encodes DocumentData with `coordinates` field for GeoPoint', () => {
      validDocumentData().forEach(data => {
        const geohash = hash({
          lat: data.coordinates.latitude,
          lng: data.coordinates.longitude,
        });
        const doc = {
          ...data,
          g: {
            geohash,
            geopoint: data.coordinates,
          },
        };
        expect(encodeDocumentUpdate(data)).toEqual(doc);
      });
    });

    it('encodeDocumentUpdate() encodes DocumentData with custom field for GeoPoint', () => {
      validDocumentData().forEach(data => {
        data.geopoint = data.coordinates;
        delete data.coordinates;
        const geohash = hash({
          lat: data.geopoint.latitude,
          lng: data.geopoint.longitude,
        });
        const doc = {
          ...data,
          g: {
            geohash,
            geopoint: data.geopoint,
          },
        };
        expect(encodeDocumentUpdate(data, 'geopoint')).toEqual(doc);
      });
    });

    it('encodeDocumentUpdate() encodes DocumentData with no GeoPoint', () => {
      validDocumentData().forEach(data => {
        delete data.coordinates;
        expect(encodeDocumentUpdate(data)).toEqual(data);
      });
    });

    it('encodeDocumentUpdate() throws error with invalid document', () => {
      invalidDocumentData().forEach(data => {
        expect(() => encodeDocumentUpdate(data)).toThrow();
      });
    });
  });

  describe('Encode GeoDocument:', () => {
    it('encodeGeoDocument() encodes GeoPoint and DocumentData to GeoDocument', () => {
      validDocumentData().forEach(data => {
        const geohash = hash({
          lat: data.coordinates.latitude,
          lng: data.coordinates.longitude,
        });
        const doc = {
          ...data,
          g: {
            geohash,
            geopoint: data.coordinates,
          },
        };
        expect(encodeGeoDocument(data.coordinates, data)).toEqual(doc);
      });
    });
  });
});
