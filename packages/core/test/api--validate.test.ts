import firebase from 'firebase/compat/app';
import {describe, expect, it} from 'vitest';

import {
  validateGeoDocument,
  validateLimit,
  validateLocation,
  validateQueryCriteria,
} from '../src/api/validate';
import {
  invalidDocumentData,
  invalidLocations,
  invalidQueryCriterias,
  validDocumentData,
  validGeoDocumentData,
  validLocations,
  validQueryCriterias,
} from './common';

describe('Validate Tests:', () => {
  describe('Validate GeoDocument:', () => {
    it('validateGeoDocument() does not throw errors given valid GeoDocumentData', () => {
      validGeoDocumentData().forEach(valid => {
        expect(() => validateGeoDocument(valid)).not.toThrow();
      });
    });

    it('validateGeoDocument() returns true given valid GeoDocumentData with flag to return boolean enabled', () => {
      validGeoDocumentData().forEach(valid => {
        expect(validateGeoDocument(valid)).toBe(true);
      });
    });

    it('validateGeoDocument() throws errors given invalid GeoDocumentData', () => {
      [...invalidDocumentData(), ...validDocumentData()].forEach(invalid => {
        expect(() => validateGeoDocument(invalid)).toThrow();
      });
      expect(() =>
        validateGeoDocument({
          g: {
            geohash: '7',
            geopoint: {
              latitude: 91,
              longitude: 181,
            } as firebase.firestore.GeoPoint,
          },
        }),
      ).toThrow();
      expect(() =>
        validateGeoDocument({
          g: {
            geohash: 'a',
            geopoint: new firebase.firestore.GeoPoint(0, 0),
          },
        }),
      ).toThrow();
    });

    it('validateGeoDocument() returns false given invalid GeoDocumentData with flag to return boolean enabled', () => {
      [...invalidDocumentData(), ...validDocumentData()].forEach(invalid => {
        expect(validateGeoDocument(invalid, true)).toBe(false);
      });
    });
  });

  describe('Validate Limit:', () => {
    it('validateLimit() does not throw errors given a number not less than 0', () => {
      [0, 0.1, 1, 500, 30].forEach(valid => {
        expect(() => validateLimit(valid)).not.toThrow();
      });
    });

    it('validateLimit() returns true given a number not less than 0', () => {
      [0, 0.1, 1, 500, 30].forEach(n => {
        expect(validateLimit(n)).toBe(true);
      });
    });

    it('validateLimit() throws errors given a number less than 0', () => {
      [-0.1, -1, -500, -30].forEach(n => {
        expect(() => validateLimit(n)).toThrow();
      });
    });

    it('validateLimit() returns false given a number less than 0 with flag to return boolean enabled', () => {
      [-0.1, -1, -500, -30].forEach(n => {
        expect(validateLimit(n, true)).toBe(false);
      });
    });

    it('validateLimit() throws errors given an invalid argument', () => {
      [it, '50', null, () => {}, {}].forEach(n => {
        expect(() => validateLimit(n as any)).toThrow();
      });
    });

    it('validateLimit() throws error with no arguments', () => {
      expect(() => (validateLimit as () => boolean)()).toThrow();
    });
  });

  describe('Validate Location:', () => {
    it('validateLocation() does not throw errors given valid locations', () => {
      validLocations().forEach(valid => {
        expect(() => validateLocation(valid)).not.toThrow();
      });
    });

    it('validateLocation() returns true given valid locations', () => {
      validLocations().forEach(valid => {
        expect(validateLocation(valid)).toBe(true);
      });
    });

    it('validateLocation() throws errors given invalid locations', () => {
      invalidLocations().forEach(invalid => {
        expect(() => validateLocation(invalid)).toThrow();
      });
    });

    it('validateLocation() returns false given invalid locations with flag to return boolean enabled', () => {
      invalidLocations().forEach(invalid => {
        expect(validateLocation(invalid, true)).toBe(false);
      });
    });
  });

  describe('Validate Query Criteria:', () => {
    it('validateQueryCriteria() does not throw errors given valid query criteria', () => {
      validQueryCriterias().forEach(valid => {
        expect(() => validateQueryCriteria(valid)).not.toThrow();
      });
    });

    it('validateQueryCriteria() throws error only when missing center or radius when `requireCenterAndRadius` flag is enabled', () => {
      validQueryCriterias().forEach(valid => {
        if (
          typeof valid.center === 'undefined' ||
          typeof valid.radius === 'undefined'
        ) {
          expect(() => validateQueryCriteria(valid, true)).toThrow();
        } else {
          expect(() => validateQueryCriteria(valid, true)).not.toThrow();
        }
      });
    });

    it('validateQueryCriteria() throws errors given invalid query criteria', () => {
      invalidQueryCriterias().forEach(invalid => {
        expect(() => validateQueryCriteria(invalid, true)).toThrow();
      });
      expect(() =>
        validateQueryCriteria(
          {center: new firebase.firestore.GeoPoint(0, 0)},
          true,
        ),
      ).toThrow();
      expect(() => validateQueryCriteria({radius: 1000}, true)).toThrow();
    });
  });
});
