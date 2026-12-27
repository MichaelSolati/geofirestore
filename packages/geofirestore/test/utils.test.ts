import {beforeEach, describe, expect, it} from 'vitest';

import {GeoFirestore} from '../src/GeoFirestore';
import {initializeApp, sanitizeSetOptions} from '../src/utils';
import {beforeEachHelper, dummySetOptions, firestore} from './common';

describe('Utils Tests:', () => {
  beforeEach(async () => {
    await beforeEachHelper();
  });

  describe('Initialize App:', () => {
    it('initializeApp() returns new instance of GeoFirestore', () => {
      expect(initializeApp(firestore)).toBeInstanceOf(GeoFirestore);
    });
  });

  describe('Sanitize SetOptions:', () => {
    it('sanitizeSetOptions() removes firestore-invalid keys from SetOptions', () => {
      const {merge, mergeFields} = dummySetOptions;
      expect(sanitizeSetOptions(dummySetOptions)).toEqual({
        merge,
        mergeFields,
      });
      expect(sanitizeSetOptions(dummySetOptions).customKey).toBeUndefined();
      expect(sanitizeSetOptions(undefined)).toBeUndefined();
    });
  });
});
