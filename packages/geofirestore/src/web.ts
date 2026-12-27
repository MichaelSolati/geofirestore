import {
  addDoc,
  CollectionReference,
  DocumentReference,
  setDoc,
  type SetOptions as WebSetOptions,
  Transaction,
  updateDoc,
  WriteBatch,
} from 'firebase/firestore';
import {
  encodeDocumentAdd,
  encodeDocumentSet,
  encodeDocumentUpdate,
  type GeoFirestoreTypes,
} from 'geofirestore-core';
import {
  geoQueryGet as geoGetDocs,
  geoQueryOnSnapshot as geoOnSnapshot,
} from 'geofirestore-core/web';

import {sanitizeSetOptions} from './sanitize';

export {type GeoFirestoreTypes, GeoQuerySnapshot} from 'geofirestore-core';
export {geoGetDocs, geoOnSnapshot};

type Options = GeoFirestoreTypes.SetOptions;
const nativeOptions = (options?: Options) =>
  sanitizeSetOptions(options) as WebSetOptions | undefined;

/**
 * Adds a document to `collection`, with its GeoPoint encoded for geo queries.
 *
 * @param collection The modular Web SDK collection reference.
 * @param documentData The document being added.
 * @param customKey The key of the document to use as the location. Otherwise we default to `coordinates`.
 */
export function geoAddDoc(
  collection: CollectionReference,
  documentData: GeoFirestoreTypes.DocumentData,
  customKey?: string,
): Promise<DocumentReference> {
  return addDoc(collection, encodeDocumentAdd(documentData, customKey));
}

/**
 * Writes a document, with its GeoPoint encoded for geo queries.
 *
 * @param reference The modular Web SDK document reference.
 * @param documentData The document being set.
 * @param options An object to configure the set behavior. Includes custom key for location in document.
 */
export function geoSetDoc(
  reference: DocumentReference,
  documentData: GeoFirestoreTypes.DocumentData,
  options?: Options,
): Promise<void> {
  const encoded = encodeDocumentSet(documentData, options);
  const sanitized = nativeOptions(options);
  return sanitized
    ? setDoc(reference, encoded, sanitized)
    : setDoc(reference, encoded);
}

/**
 * Updates a document, re-encoding its GeoPoint if the update includes one.
 *
 * @param reference The modular Web SDK document reference.
 * @param data The fields to update.
 * @param customKey The key of the document to use as the location. Otherwise we default to `coordinates`.
 */
export function geoUpdateDoc(
  reference: DocumentReference,
  data: GeoFirestoreTypes.UpdateData,
  customKey?: string,
): Promise<void> {
  return updateDoc(reference, encodeDocumentUpdate(data, customKey));
}

/**
 * Queues a geo-encoded `set` on a write batch or transaction.
 */
export function geoSet<T extends WriteBatch | Transaction>(
  writer: T,
  reference: DocumentReference,
  documentData: GeoFirestoreTypes.DocumentData,
  options?: Options,
): T {
  const encoded = encodeDocumentSet(documentData, options);
  const sanitized = nativeOptions(options);
  if (sanitized) {
    (writer as WriteBatch).set(reference, encoded, sanitized);
  } else {
    (writer as WriteBatch).set(reference, encoded);
  }
  return writer;
}

/**
 * Queues a geo-encoded `update` on a write batch or transaction.
 */
export function geoUpdate<T extends WriteBatch | Transaction>(
  writer: T,
  reference: DocumentReference,
  data: GeoFirestoreTypes.UpdateData,
  customKey?: string,
): T {
  (writer as WriteBatch).update(
    reference,
    encodeDocumentUpdate(data, customKey) as any,
  );
  return writer;
}
