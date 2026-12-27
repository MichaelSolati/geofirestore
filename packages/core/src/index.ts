export {
  type GeoQueryAdapter,
  methodAdapter,
  snapshotDocChanges,
  snapshotExists,
} from './adapter';
export {
  encodeDocumentAdd,
  encodeDocumentSet,
  encodeDocumentUpdate,
  encodeGeoDocument,
} from './api/encode';
export {createGeoQueryGet, geoQueryGet} from './api/query-get';
export {
  createGeoQueryOnSnapshot,
  geoQueryOnSnapshot,
} from './api/query-on-snapshot';
export {GeoQuerySnapshot} from './api/snapshot';
export {
  validateGeoDocument,
  validateLimit,
  validateLocation,
  validateQueryCriteria,
} from './api/validate';
export * from './definitions';
