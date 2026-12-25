import {afterEach, beforeEach, describe, expect, it} from 'vitest';

import {methodAdapter} from '../src/adapter';
import {encodeDocumentAdd} from '../src/api/encode';
import {GeoQueryOnSnapshot} from '../src/api/query-on-snapshot';
import {
  afterEachHelper,
  beforeEachHelper,
  collection,
  invalidQueryCriterias,
  stubCollection,
  validQueryCriterias,
} from './common';

describe('GeoQueryOnSnapshot Tests:', () => {
  beforeEach(async () => {
    await beforeEachHelper();
  });

  afterEach(async () => {
    await afterEachHelper();
  });

  describe('Constructor:', () => {
    it('Constructor throws errors given invalid Query Criteria', async () => {
      await stubCollection();
      invalidQueryCriterias().forEach(criteria => {
        expect(
          () =>
            new GeoQueryOnSnapshot(
              [collection],
              criteria,
              methodAdapter,
              () => {},
            ),
        ).toThrow();
      });
    });

    it('Constructor does not throw errors given valid arguments', async () => {
      await stubCollection();
      validQueryCriterias().forEach(criteria => {
        if (criteria.center) {
          expect(() => {
            const instance = new GeoQueryOnSnapshot(
              [collection],
              criteria,
              methodAdapter,
              () => {},
              () => {},
            );
            instance.unsubscribe()();
          }).not.toThrow();
        }
      });
    });
  });

  describe('unsubscribe():', () => {
    it('unsubscribe() stops all updates to function', async () => {
      await stubCollection();
      await new Promise<void>(resolve => {
        let count = 0;
        let timer: ReturnType<typeof setTimeout> | undefined;
        const instance = new GeoQueryOnSnapshot(
          [collection],
          validQueryCriterias()[0],
          methodAdapter,
          () => {
            if (!timer) {
              instance.unsubscribe()();
              void collection.add(
                encodeDocumentAdd({
                  coordinates: validQueryCriterias()[0].center,
                }),
              );
              timer = setTimeout(() => {
                expect(count).toBe(1);
                resolve();
              }, 5000);
            }
            count++;
          },
        );
      });
    });
  });
});
