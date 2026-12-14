import {createRollupConfig} from '../../rollup.config.shared.mjs';

export default createRollupConfig(import.meta.url, [
  '@types/node',
  'geofirestore-core',
]);
