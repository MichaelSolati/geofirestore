import {type GeoFirestoreTypes} from 'geofirestore-core';

/**
 * Removes geofirestore-only fields (`customKey`) before passing `SetOptions` to Firestore.
 *
 * @param options The `SetOptions` object, if provided.
 * @return A cloned options object without `customKey`, or `undefined` when omitted.
 */
export function sanitizeSetOptions(
  options?: GeoFirestoreTypes.SetOptions,
): GeoFirestoreTypes.SetOptions | undefined {
  if (!options) {
    return undefined;
  }
  const clone = {...options};
  delete clone.customKey;
  return clone;
}
