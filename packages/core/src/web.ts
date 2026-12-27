import {
  endAt,
  getDocs,
  getDocsFromCache,
  getDocsFromServer,
  limit,
  onSnapshot,
  orderBy,
  Query,
  query,
  startAt,
} from 'firebase/firestore';

import {type GeoQueryAdapter} from './adapter';
import {createGeoQueryGet} from './api/query-get';
import {createGeoQueryOnSnapshot} from './api/query-on-snapshot';
import {GeoQuerySnapshot} from './api/snapshot';
import {type GeoFirestoreTypes} from './definitions';

/**
 * Adapter for the modular Web SDK (`firebase/firestore`).
 */
export const webAdapter: GeoQueryAdapter<Query> = {
  bound: (q, start, end) =>
    query(q, orderBy('g.geohash'), startAt(start), endAt(end)),
  get: (q, options) =>
    (options?.source === 'cache'
      ? getDocsFromCache(q)
      : options?.source === 'server'
        ? getDocsFromServer(q)
        : getDocs(q)) as any,
  limit: (q, n) => query(q, limit(n)),
  onSnapshot: (q, onNext, onError) => onSnapshot(q, onNext as any, onError),
};

/**
 * Executes a modular Web SDK query and returns the result(s) as a GeoQuerySnapshot.
 */
export const geoQueryGet: (
  query: Query,
  queryCriteria: GeoFirestoreTypes.QueryCriteria,
  options?: GeoFirestoreTypes.GetOptions,
) => Promise<GeoQuerySnapshot> = createGeoQueryGet(webAdapter);

/**
 * Subscribes to a modular Web SDK query and emits its result(s) as GeoQuerySnapshots.
 */
export const geoQueryOnSnapshot: (
  query: Query,
  queryCriteria: GeoFirestoreTypes.QueryCriteria,
) => (
  onNext: (snapshot: GeoQuerySnapshot) => void,
  onError?: (error: Error) => void,
) => () => void = createGeoQueryOnSnapshot(webAdapter);

export {GeoQuerySnapshot};
