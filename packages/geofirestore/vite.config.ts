import {createLibConfig} from '../../vite.shared';

export default createLibConfig({index: 'src/index.ts', web: 'src/web.ts'}, [
  /^firebase(\/.*)?$/,
  /^@google-cloud\/firestore(\/.*)?$/,
  /^geofirestore-core(\/.*)?$/,
]);
