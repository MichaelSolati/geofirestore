import {type GeoFirestoreTypes} from 'geofirestore-core';

import {GeoFirestore} from './GeoFirestore';

export {sanitizeSetOptions} from './sanitize';

/**
 * Initializes GeoFirestore instance.
 * @param firestore Firestore represents a Firestore Database and is the entry point for all Firestore operations.
 * @return GeoFirestore instance.
 */
export function initializeApp(
  firestore: GeoFirestoreTypes.NativeFirestore,
): GeoFirestore {
  return new GeoFirestore(firestore);
}
