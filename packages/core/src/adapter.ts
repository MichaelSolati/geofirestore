import {type GeoFirestoreTypes} from './definitions';

/**
 * The few Firestore operations geofirestore needs to run a geo query. Each Firestore SDK flavor supplies one.
 */
export interface GeoQueryAdapter<Q = GeoFirestoreTypes.NativeQuery> {
  /** Restricts `query` to documents whose `g.geohash` is between `start` and `end`. */
  bound(query: Q, start: string, end: string): Q;
  /** Executes `query` once. */
  get(
    query: Q,
    options?: GeoFirestoreTypes.GetOptions,
  ): Promise<GeoFirestoreTypes.NativeQuerySnapshot>;
  /** Limits `query` to `limit` documents. */
  limit(query: Q, limit: number): Q;
  /** Listens to `query`, returning the unsubscribe function. */
  onSnapshot(
    query: Q,
    onNext: (snapshot: GeoFirestoreTypes.NativeQuerySnapshot) => void,
    onError: (error: Error) => void,
  ): () => void;
}

/**
 * Adapter for SDKs with a method-style query API: `firebase/compat` and `@google-cloud/firestore`.
 */
export const methodAdapter: GeoQueryAdapter = {
  bound: (query, start, end) =>
    query.orderBy('g.geohash').startAt(start).endAt(end),
  get: (query, options) => query.get(options),
  limit: (query, limit) => query.limit(limit),
  onSnapshot: (query, onNext, onError) => query.onSnapshot(onNext, onError),
};

/**
 * Reads `exists`, which is a property in most SDKs and a method in the modular Web SDK.
 */
export function snapshotExists(snapshot: {
  exists: boolean | (() => boolean);
}): boolean {
  return typeof snapshot.exists === 'function'
    ? snapshot.exists()
    : snapshot.exists;
}

/**
 * Reads `docChanges`, supporting both method-based snapshots (Web SDK and `@google-cloud/firestore`) and plain-array snapshots.
 */
export function snapshotDocChanges(
  snapshot: GeoFirestoreTypes.NativeQuerySnapshot,
): GeoFirestoreTypes.NativeDocumentChange[] {
  return typeof snapshot.docChanges === 'function'
    ? snapshot.docChanges()
    : snapshot.docChanges;
}
