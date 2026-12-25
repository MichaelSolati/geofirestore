/* tslint:disable:no-namespace no-shadowed-variable */

export namespace GeoFirestoreTypes {
  /**
   * Document data with geofirestore specific subobject of `g`.
   */
  export interface GeoDocumentData extends DocumentData {
    g: {
      /**
       * Geohash of GeoPoint of Document.
       */
      geohash: string;
      /**
       * GeoPoint to index Document by.
       */
      geopoint: GeoPoint;
    };
  }
  /**
   * Document data consists of fields mapped to values.
   */
  export interface DocumentData {
    [field: string]: any;
  }
  /**
   * A `DocumentChange` represents a change to the documents matching a query.
   * It contains the document affected and the type of change that occurred.
   */
  export interface DocumentChange<T = GeoDocumentData> {
    /** The document affected by this change. */
    doc: QueryDocumentSnapshot<T>;
    /**
     * The index of the changed document in the result set immediately after
     * this `DocumentChange` (i.e. supposing that all prior `DocumentChange`
     * objects and the current `DocumentChange` object have been applied).
     * Is -1 for 'removed' events.
     */
    newIndex: number;
    /**
     * The index of the changed document in the result set immediately prior to
     * this `DocumentChange` (i.e. supposing that all prior `DocumentChange` objects
     * have been applied). Is -1 for 'added' events.
     */
    oldIndex: number;
    /** The type of change ('added', 'modified', or 'removed'). */
    type: 'added' | 'modified' | 'removed';
  }
  /**
   * Information for a geoquery, such as the radius of the query,
   * the origin of the query, and how many documents to return.
   */
  export interface QueryCriteria {
    /**
     * Starting point of GeoQuery.
     */
    center?: GeoPoint;
    /**
     * Radius in Km for GeoQuery.
     */
    radius?: number;
    /**
     * Number of Documents to limit query to.
     */
    limit?: number;
  }
  /**
   * A `QueryDocumentSnapshot` contains data read from a document in your
   * Firestore database as part of a query. The document is guaranteed to exist
   * and its data can be extracted with `.data()` or `.get(<field>)` to get a
   * specific field.
   *
   * A `QueryDocumentSnapshot` offers the same API surface as a
   * `DocumentSnapshot`. Since query results contain only existing documents, the
   * `exists` property will always be true and `data()` will never return
   * 'undefined'.
   */
  export interface QueryDocumentSnapshot<T = GeoDocumentData> {
    /**
     * Property of the `DocumentSnapshot` that signals whether or not the data
     * exists. True if the document exists.
     */
    exists: boolean;
    /**
     * Property of the `DocumentSnapshot` that provides the document's ID.
     */
    id: string;
    /**
     * Retrieves all fields in the document as an Object.
     *
     * By default, `FieldValue.serverTimestamp()` values that have not yet been
     * set to their final value will be returned as `null`. You can override
     * this by passing an options object.
     *
     * @return An Object containing all fields in the document.
     */
    data: () => T;
    /**
     * Distance in Km from center of geoquery.
     */
    distance: number;
  }
  /**
   * An options object that configures the behavior of `set()` calls in
   * DocumentReference, WriteBatch and Transaction. These calls can be
   * configured to perform granular merges instead of overwriting the target
   * documents in their entirety by providing a `SetOptions` with `merge: true`.
   */
  export interface SetOptions {
    /**
     * Key to use for GeoPoint.
     */
    customKey?: string;
    /**
     * Changes the behavior of a set() call to only replace the values specified
     * in its data argument. Fields omitted from the set() call remain
     * untouched.
     */
    merge?: boolean;
    /**
     * Changes the behavior of set() calls to only replace the specified field
     * paths. Any field path that is not specified is ignored and remains
     * untouched.
     */
    mergeFields?: (string | FieldPath)[];
  }
  /**
   * Options that configure how data is retrieved from a `DocumentSnapshot`
   * (e.g. the desired behavior for server timestamps that have not yet been set
   * to their final value).
   */
  export interface SnapshotOptions {
    serverTimestamps?: 'estimate' | 'previous' | 'none';
  }
  /**
   * Update data (for use with `DocumentReference.update()`) consists of field
   * paths (e.g. 'foo' or 'foo.baz') mapped to values. Fields that contain dots
   * reference nested fields within the document.
   */
  export interface UpdateData {
    [fieldPath: string]: any;
  }
  /**
   * Filter conditions in a `Query.where()` clause are specified using the
   * strings '<', '<=', '==', '!=', '>=', '>', 'array-contains', 'in',
   * 'array-contains-any', and 'not-in'.
   */
  export type WhereFilterOp =
    | '<'
    | '<='
    | '=='
    | '!='
    | '>='
    | '>'
    | 'array-contains'
    | 'in'
    | 'not-in'
    | 'array-contains-any';
  /**
   * Options that configure how data is retrieved from `get()` calls (Web SDK only).
   */
  export interface GetOptions {
    source?: 'default' | 'server' | 'cache';
  }
  /**
   * A latitude/longitude pair. Satisfied by every Firestore SDK `GeoPoint`.
   */
  export interface GeoPoint {
    readonly latitude: number;
    readonly longitude: number;
  }
  /** Identifies a field in a document. Satisfied by every Firestore SDK `FieldPath`. */
  export type FieldPath = object;
  /**
   * The structural shape of Firestore objects that geofirestore uses. The namespaced Web SDK (`firebase/compat`)
   * and `@google-cloud/firestore` satisfy these, so geofirestore does not import either SDK.
   */
  export interface NativeDocumentSnapshot {
    exists: boolean | (() => boolean);
    id: string;
    ref: NativeDocumentReference;
    data(options?: SnapshotOptions): any;
    get(fieldPath: string | FieldPath, options?: SnapshotOptions): any;
    isEqual(other: any): boolean;
  }
  export interface NativeQueryDocumentSnapshot {
    exists: boolean | (() => boolean);
    id: string;
    data(options?: SnapshotOptions): any;
  }
  export interface NativeDocumentChange {
    doc: NativeQueryDocumentSnapshot;
    newIndex: number;
    oldIndex: number;
    type: 'added' | 'modified' | 'removed';
  }
  export interface NativeQuerySnapshot {
    docs: NativeQueryDocumentSnapshot[];
    docChanges: NativeDocumentChange[] | (() => NativeDocumentChange[]);
  }
  export interface NativeQuery {
    firestore: NativeFirestore;
    endAt(...fieldValues: any[]): NativeQuery;
    get(options?: GetOptions): Promise<NativeQuerySnapshot>;
    limit(limit: number): NativeQuery;
    onSnapshot(
      onNext: (snapshot: any) => void,
      onError?: (error: any) => void,
    ): () => void;
    orderBy(fieldPath: string | FieldPath, direction?: any): NativeQuery;
    startAt(...fieldValues: any[]): NativeQuery;
    where(
      fieldPath: string | FieldPath,
      opStr: WhereFilterOp,
      value: any,
    ): NativeQuery;
  }
  export interface NativeCollectionReference extends NativeQuery {
    id: string;
    parent: NativeDocumentReference | null;
    path: string;
    add(data: any): Promise<NativeDocumentReference>;
    doc(documentPath?: string): NativeDocumentReference;
  }
  export interface NativeDocumentReference {
    firestore: NativeFirestore;
    id: string;
    parent: NativeCollectionReference;
    path: string;
    collection(collectionPath: string): NativeCollectionReference;
    delete(): Promise<void>;
    get(options?: GetOptions): Promise<NativeDocumentSnapshot>;
    isEqual(other: any): boolean;
    onSnapshot(
      onNext: (snapshot: any) => void,
      onError?: (error: any) => void,
    ): () => void;
    set(data: any, options?: any): Promise<void>;
    update(...args: any[]): Promise<void>;
  }
  export interface NativeFirestore {
    batch(): NativeWriteBatch;
    collection(collectionPath: string): NativeCollectionReference;
    collectionGroup(collectionId: string): NativeQuery;
    doc(documentPath: string): NativeDocumentReference;
    runTransaction<T>(
      updateFunction: (transaction: any) => Promise<T>,
    ): Promise<T>;
  }
  export interface NativeTransaction {
    delete(documentRef: any): NativeTransaction;
    get(documentRef: any): Promise<NativeDocumentSnapshot>;
    set(documentRef: any, data: any, options?: any): NativeTransaction;
    update(documentRef: any, ...args: any[]): NativeTransaction;
  }
  export interface NativeWriteBatch {
    commit(): Promise<void>;
    delete(documentRef: any): NativeWriteBatch;
    set(documentRef: any, data: any, options?: any): NativeWriteBatch;
    update(documentRef: any, ...args: any[]): NativeWriteBatch;
  }
}
