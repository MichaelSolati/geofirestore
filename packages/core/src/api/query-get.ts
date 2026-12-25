import {type GeoQueryAdapter, methodAdapter} from '../adapter';
import {type GeoFirestoreTypes} from '../definitions';
import {calculateDistance, generateQuery} from '../utils';
import {GeoQuerySnapshot} from './snapshot';
import {validateQueryCriteria} from './validate';

/**
 * Creates a `geoQueryGet` function for the Firestore SDK `adapter` describes.
 *
 * @param adapter The adapter of the Firestore SDK the queries belong to.
 */
export function createGeoQueryGet<Q>(adapter: GeoQueryAdapter<Q>) {
  /**
   * Executes a query and returns the result(s) as a GeoQuerySnapshot.
   *
   * Note: By default, get() attempts to provide up-to-date data when possible by waiting for data from the server, but it may return
   * cached data or fail if you are offline and the server cannot be reached. The `options` parameter (Web SDK only) alters this.
   *
   * @param query The Firestore Query instance.
   * @param queryCriteria The query criteria of geo based queries, includes field such as center, radius, and limit.
   * @param options Options for how to get the data (Web SDK only).
   */
  return (
    query: Q,
    queryCriteria: GeoFirestoreTypes.QueryCriteria,
    options: GeoFirestoreTypes.GetOptions = {source: 'default'},
  ): Promise<GeoQuerySnapshot> => {
    if (queryCriteria.center && typeof queryCriteria.radius === 'number') {
      const queries = generateQuery(query, queryCriteria, adapter).map(q =>
        adapter.get(q, options),
      );

      return Promise.all(queries).then(value =>
        new GeoQueryGet(value, queryCriteria).getGeoQuerySnapshot(),
      );
    }

    const limited = queryCriteria.limit
      ? adapter.limit(query, queryCriteria.limit)
      : query;
    return adapter
      .get(limited, options)
      .then(snapshot => new GeoQuerySnapshot(snapshot));
  };
}

/**
 * Executes a query of a namespaced SDK (`firebase/compat` or `@google-cloud/firestore`) and returns the result(s) as a GeoQuerySnapshot.
 */
export const geoQueryGet = createGeoQueryGet(methodAdapter);

/**
 * A `GeoJoinerGet` aggregates multiple `get` results.
 */
export class GeoQueryGet {
  private _docs: Map<string, GeoFirestoreTypes.NativeQueryDocumentSnapshot> =
    new Map();

  /**
   * @param snapshots An array of snpashots from a Firestore Query `get` call.
   * @param _queryCriteria The query criteria of geo based queries, includes field such as center, radius, and limit.
   */
  constructor(
    snapshots: GeoFirestoreTypes.NativeQuerySnapshot[],
    private _queryCriteria: GeoFirestoreTypes.QueryCriteria,
  ) {
    validateQueryCriteria(_queryCriteria);

    snapshots.forEach((snapshot: GeoFirestoreTypes.NativeQuerySnapshot) => {
      snapshot.docs.forEach(doc => {
        const distance = calculateDistance(
          this._queryCriteria.center,
          (doc.data() as GeoFirestoreTypes.GeoDocumentData).g.geopoint,
        );

        if (this._queryCriteria.radius >= distance) {
          this._docs.set(doc.id, doc);
        }
      });
    });

    if (
      this._queryCriteria.limit &&
      this._docs.size > this._queryCriteria.limit
    ) {
      const arrayToLimit = Array.from(this._docs.values())
        .map(doc => {
          return {
            distance: calculateDistance(
              this._queryCriteria.center,
              (doc.data() as GeoFirestoreTypes.GeoDocumentData).g.geopoint,
            ),
            id: doc.id,
          };
        })
        .sort((a, b) => a.distance - b.distance);

      for (let i = this._queryCriteria.limit; i < arrayToLimit.length; i++) {
        this._docs.delete(arrayToLimit[i].id);
      }
    }
  }

  /**
   * Returns parsed docs as a GeoQuerySnapshot.
   *
   * @return A new `GeoQuerySnapshot` of the filtered documents from the `get`.
   */
  getGeoQuerySnapshot(): GeoQuerySnapshot {
    const docs = Array.from(this._docs.values());
    return new GeoQuerySnapshot(
      {
        docs,
        docChanges: () =>
          docs.map((doc, index) => {
            return {doc, newIndex: index, oldIndex: -1, type: 'added'};
          }),
      } as GeoFirestoreTypes.NativeQuerySnapshot,
      this._queryCriteria.center,
    );
  }
}
