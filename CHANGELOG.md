## [5.2.1](https://github.com/MichaelSolati/geofirestore/compare/v5.2.0...v5.2.1) (2026-12-14)

### Features

* **monorepo:** rebuild with geofirestore-core, slopgate, and release pipeline ([5c57f56](https://github.com/MichaelSolati/geofirestore/commit/5c57f56258a13eabd413ca47fce0dad1a8ea9b55))

## 5.2.0 (2022-05-09)

### Build System

* **deps:** bump ajv from 5.5.2 to 6.12.6 ([#228](https://github.com/MichaelSolati/geofirestore/pull/228)) ([a46dc62d](https://github.com/MichaelSolati/geofirestore/commit/a46dc62de5d13d627559fb3e8b66dc7ce854f0b6))

## 5.0.0 (2022-02-09) (includes [geofirestore-core v5.0.0](https://github.com/MichaelSolati/geofirestore-core/releases/tag/v5.0.0))

### Features

* **compat:** update dependencies and use firebase v9 compat ([#225](https://github.com/MichaelSolati/geofirestore/pull/225)) ([aeb54a3e](https://github.com/MichaelSolati/geofirestore/commit/aeb54a3eb2edffbddf152c9a6bafbe23e7c1f91f))
* **compat (geofirestore-core):** update dependencies and use firebase v9 compat ([#4](https://github.com/MichaelSolati/geofirestore-core/pull/4)) ([8fbcb744](https://github.com/MichaelSolati/geofirestore-core/commit/8fbcb74448a57895bdbeacc908b58b804dc74b03))

## 4.4.2 (2021-06-12)

### Styles

* fix up code to pass linting test ([33276661](https://github.com/MichaelSolati/geofirestore/commit/33276661d8927afe04db540725845957bb8aba3f))

### Build System

* update release script ([5506f78a](https://github.com/MichaelSolati/geofirestore/commit/5506f78a666033abfed2af8fb18159f6712298c4))

### Tests

* **GeoTransaction:** disable tests that can't run on the emulator ([effacba3](https://github.com/MichaelSolati/geofirestore/commit/effacba3567d524313a16d385fd69ebbc7163049))
* **firebase:** use emulator to run tests ([64ec3ac3](https://github.com/MichaelSolati/geofirestore/commit/64ec3ac3ccae812a81630ab83c83d2e9150000d0))

### Chores

* update dependencies ([a6cc0899](https://github.com/MichaelSolati/geofirestore/commit/a6cc089968934d1a67262360bbd0e08ad2a432a3))

## geofirestore-core 4.4.4 (2021-06-11)

### Bug Fixes

* **release:** reorder deploys ([72f3c9f5](https://github.com/MichaelSolati/geofirestore-core/commit/72f3c9f57da2487a50b155e006f8f92356d207a1))

## geofirestore-core 4.4.3 (2021-06-11)

### Bug Fixes

* **release:** set target for firebase deploy ([8eac6604](https://github.com/MichaelSolati/geofirestore-core/commit/8eac66044af95d053fddf52a291e934dad514781))

## geofirestore-core 4.4.2 (2021-06-11)

### Bug Fixes

* **release:** set `channelId` to `live` ([820605c7](https://github.com/MichaelSolati/geofirestore-core/commit/820605c736e93e730ce6e2c7a6152c0b92fa003c))

## geofirestore-core 4.4.1 (2021-06-11)

### Styles

* fix up code to pass linting test ([c0fbe334](https://github.com/MichaelSolati/geofirestore-core/commit/c0fbe3345c028d70da1039321a764fff4a73012a))

### Build System

* update release script ([fb75cd46](https://github.com/MichaelSolati/geofirestore-core/commit/fb75cd46a69169e73fd88eca31ebf3a154b2e223))

### Tests

* **firebase:** use emulator to run tests ([5e3d9f94](https://github.com/MichaelSolati/geofirestore-core/commit/5e3d9f94ea85a412d50597470a68d981ee41821c))

### Chores

* update dependencies ([bc0ab59d](https://github.com/MichaelSolati/geofirestore-core/commit/bc0ab59d076deee073525b81eb76a857b04ccdc9))

## 4.4.1 (2020-12-13)

### Build System

* **deps:** bump ini from 1.3.5 to 1.3.7 ([#204](https://github.com/MichaelSolati/geofirestore/pull/204)) ([a9cc0ab0](https://github.com/MichaelSolati/geofirestore/commit/a9cc0ab00b0b5aab3af95656dd2cb4f427334e2c))

### Chores

* update `geofirestore-core`. fixes [#202](https://github.com/MichaelSolati/geofirestore/pull/202) ([a6fd4134](https://github.com/MichaelSolati/geofirestore/commit/a6fd4134a1b65402fb1e56e707e8118bfb3c2c38))
* **github:** configure stalebot ([9aee4ad2](https://github.com/MichaelSolati/geofirestore/commit/9aee4ad290fe40572a3899842aaad656fea635e4))
* **firebase:** update firestore indexes ([42ee6e0f](https://github.com/MichaelSolati/geofirestore/commit/42ee6e0fb2bd0cd986e41e83e03218d7df8173f0))

## geofirestore-core 4.4.0 (2020-12-13)

### Code Refactoring

* **GeoFirestoreTypes:** set WhereFilterOp from Firestore definition ([df1cd631](https://github.com/MichaelSolati/geofirestore-core/commit/df1cd631733ab1d1ab87e670298d0cd8e0498f6f))

## 4.4.0 (2020-11-26)

### Styles

* **test:** fix formating of test code ([962969fa](https://github.com/MichaelSolati/geofirestore/commit/962969fa00edba31912400a3d1aa7d60a1dd8244))

### Build System

* update GitHub actions to only run in certain cases ([383990c6](https://github.com/MichaelSolati/geofirestore/commit/383990c63a93d3207a0ecb0d26f7bb1d7d110a5f))
* **deps:** bump bl from 4.0.2 to 4.0.3 ([#191](https://github.com/MichaelSolati/geofirestore/pull/191)) ([84fcb96a](https://github.com/MichaelSolati/geofirestore/commit/84fcb96a475bc35fb8f06f6f78f388c3c874b337))

### Tests

* update tests and remove `settings` from `GeoFirestore` ([4b1bd275](https://github.com/MichaelSolati/geofirestore/commit/4b1bd27575bdcebbf55de22b4b2502b44a8a5e2d))

### Chores

* **typescript:** update typescript ([95858bd1](https://github.com/MichaelSolati/geofirestore/commit/95858bd133869dfc828d9fc8b7de587fd2e96a37))
* update dependencies ([d8bcb322](https://github.com/MichaelSolati/geofirestore/commit/d8bcb3224497f0386fcca771dee814f644ea4d68))

## geofirestore-core 4.3.0 (2020-11-23)

### Chores

* remove `@types/node` ([bd539374](https://github.com/MichaelSolati/geofirestore-core/commit/bd539374c6ced4cb84a94212f8ea9365e04d3526))

## geofirestore-core 4.2.0 (2020-11-23)

### Features

* **firebase:** add support for firebase 8, fixes [#3](https://github.com/MichaelSolati/geofirestore-core/pull/3), fixes [MichaelSolati/geofirestore#198](https://github.com/MichaelSolati/geofirestore/issues/198) ([8c238407](https://github.com/MichaelSolati/geofirestore-core/commit/8c2384078ab4892d55f7b8380c330e35f72cfb3e))

### Bug Fixes

* re-add `@types/node` ([3c095036](https://github.com/MichaelSolati/geofirestore-core/commit/3c095036c69c6b8f613ad4f177874a92e4240e62))

### Build System

* update GitHub actions ([7bf52ac8](https://github.com/MichaelSolati/geofirestore-core/commit/7bf52ac8c1ad9632eaaf27006b320a6704b8d1f5))

### Tests

* **firebase:** update firebase import in tests ([be5e026b](https://github.com/MichaelSolati/geofirestore-core/commit/be5e026b2b6388ef4a9536e8518de00f42f03cb1))
* **GeoQueryOnSnapshot:** add tests for `api/query-on-snapshot.ts` ([deedd8f5](https://github.com/MichaelSolati/geofirestore-core/commit/deedd8f58adf5a8e51d576a6d5c967e99aadbbd9))
* **utils:** add tests for util functions ([0adee9a5](https://github.com/MichaelSolati/geofirestore-core/commit/0adee9a5822d3164164c077c5aaada74d92576d7))

### Chores

* update and lock dependencies ([745c55cc](https://github.com/MichaelSolati/geofirestore-core/commit/745c55cc28546a6cb931301824ffe7ac63ba9897))

## 4.3.0 (2020-08-01)

### Features

* **GeoFirestore:** add method for `settings` ([cace72c9](https://github.com/MichaelSolati/geofirestore/commit/cace72c983131e1ddf0ddeb90194c78a6f9caac8))
* **GeoFirestore:** add method for `doc` ([3992c978](https://github.com/MichaelSolati/geofirestore/commit/3992c978e377623cf524d0dada8eb90a8ca1ced0))
* **GeoFirestore:** add method for `collectionGroup`, fixes [#187](https://github.com/MichaelSolati/geofirestore/pull/187) ([7d34d877](https://github.com/MichaelSolati/geofirestore/commit/7d34d87701f7068eca064df916ae752d69b609b6))

### Build System

* include comments in `dist/**/*.d.ts` files ([ef4e6366](https://github.com/MichaelSolati/geofirestore/commit/ef4e6366476ebdaeaea3cd967122c03ad5469cbc))

## geofirestore-core 4.1.2 (2020-08-01)

### Bug Fixes

* include comments in `dist/**/*.d.ts` files ([eea05c55](https://github.com/MichaelSolati/geofirestore-core/commit/eea05c552dd2abb343df8de35c07c936500edce8))

## geofirestore-core 4.1.1 (2020-08-01)

### Documentation

* **definitions:** add docs to all interfaces and types ([85205395](https://github.com/MichaelSolati/geofirestore-core/commit/85205395e5e6ea3a5a83d9285f048126e4d8ee47))

### Chores

* update dependencies ([00281184](https://github.com/MichaelSolati/geofirestore-core/commit/0028118478698606ac5b7afbd68ab92ef07c0c89))
* lint and test on deploy ([487fe572](https://github.com/MichaelSolati/geofirestore-core/commit/487fe572542045f7ee89320ab9fecb051aa3bbc6))
* run `Lint and Test` only on pull requests and pushes ([ee910ec7](https://github.com/MichaelSolati/geofirestore-core/commit/ee910ec7dc223325874a9755d8e01152d595977f))

## 4.2.1 (2020-07-19)

### Bug Fixes

* **README:** fix CI badge in README ([3767b8a7](https://github.com/MichaelSolati/geofirestore/commit/3767b8a7c68216e9ea8e292c92ba481e4186f852))

## 4.2.0 (2020-07-19)

### Features

* **GeoWriteBatch:** allow custom key to be defined at write batch level ([d1d61436](https://github.com/MichaelSolati/geofirestore/commit/d1d614367469ac1b1be1b9aedbe091830cba8ec4))
* **GeoTransaction:** allow custom key to be defined at transaction level ([924accad](https://github.com/MichaelSolati/geofirestore/commit/924accadcdedddc20d3708f433e0e7971fe9e7a6))
* **GeoCollectionReference:** allow custom key to be defined at collection level ([284c90c6](https://github.com/MichaelSolati/geofirestore/commit/284c90c677560dbf48e870b6b6e433fe19890e34))

### Build System

* run GitHub action for pushes, pull requests, and releases ([0c1a8045](https://github.com/MichaelSolati/geofirestore/commit/0c1a804516fa3f99cc3b2cc85c33ebde174952eb))
* **deps:** bump lodash from 4.17.15 to 4.17.19 ([#186](https://github.com/MichaelSolati/geofirestore/pull/186)) ([cdcc4801](https://github.com/MichaelSolati/geofirestore/commit/cdcc480169ce662a9bb5c67b673223aed6ceb72a))

## 4.1.3 (2020-07-05)

### Documentation

* **README:** clarify security rules ([2fd87cb6](https://github.com/MichaelSolati/geofirestore/commit/2fd87cb6b058d7f85ee88a5702d87cb71cce0dd7))

### Build System

* update ci so only one workflow runs on a tag ([949e4719](https://github.com/MichaelSolati/geofirestore/commit/949e4719bc6cbddbea43544f809a88f139951da4))

## 4.1.2 (2020-07-02)

### Chores

* remove `@types/node` from `devDependencies` ([f8b2cd36](https://github.com/MichaelSolati/geofirestore/commit/f8b2cd36fac6105e778952ca25d3ca560774b818))

## 4.1.1 (2020-07-02)

### Documentation

* **README:** add details about security rules ([90503ef3](https://github.com/MichaelSolati/geofirestore/commit/90503ef3ccbd52e6856e2e61a5a94554a794e579))

### Chores

* update `geofirestore-core` to v4.1.0 ([c35ee4da](https://github.com/MichaelSolati/geofirestore/commit/c35ee4da362b72305ec57949c8aad64e16ff44e6))
* update tests ([2d834fb5](https://github.com/MichaelSolati/geofirestore/commit/2d834fb58e0b694b23b5132e627e19b11ece45cc))

## geofirestore-core 4.1.0 (2020-07-02)

### Bug Fixes

* **encodeGeoDocument:** clone object instead of mutating original, fixes [#1](https://github.com/MichaelSolati/geofirestore-core/pull/1) ([b6f64e7d](https://github.com/MichaelSolati/geofirestore-core/commit/b6f64e7df172a92a1d9e85f391fa5d3e55348a2f))

### Code Refactoring

* move all exported functions to `/api` ([246cc642](https://github.com/MichaelSolati/geofirestore-core/commit/246cc64223965dc48c06a77275130ff1cc1080e1))

### Tests

* add tests for `api/validate.ts` ([8a9f6dbc](https://github.com/MichaelSolati/geofirestore-core/commit/8a9f6dbc990b5ae2b284282a827e64cab5653436))
* add tests for `api/encode.ts` ([11e5667d](https://github.com/MichaelSolati/geofirestore-core/commit/11e5667d4d4e14a37a6157191b39ef7b0c8448e8))

## 4.1.0 (2020-06-22)

### Features

* **initializeApp:** add function to create new GeoFirestore instance ([bb319907](https://github.com/MichaelSolati/geofirestore/commit/bb31990720da18164f3431369c1f7b96cf315e7c))

### Bug Fixes

* **lint:** add `;` to `utils.test.ts` for linting ([8fb13947](https://github.com/MichaelSolati/geofirestore/commit/8fb13947fb945706454388f9bde37e24644c3961))

### Code Refactoring

* use `geofirestore-core` ([4fa86038](https://github.com/MichaelSolati/geofirestore/commit/4fa86038c7603eba3dcfce473d8d942c906ddb62))

### Documentation

* update README to use `initializeApp` ([833975ba](https://github.com/MichaelSolati/geofirestore/commit/833975babb03f2e818d7eabbc539125eef91a44d))

## geofirestore-core 4.0.0 (2020-06-22)

### Features

* add functions for `onSnapshot` and `get` for geoqueries ([e95be225](https://github.com/MichaelSolati/geofirestore-core/commit/e95be225de9c0f79b5988dfb83162a603cae0261))
* **encode:** add functions to encode a document ([7c314692](https://github.com/MichaelSolati/geofirestore-core/commit/7c314692d543824976588d2785108bc9c83c9412))

### Code Refactoring

* export specific functions from `/utils` ([3af42212](https://github.com/MichaelSolati/geofirestore-core/commit/3af42212000c996fb29eff80fe2c7d3215c631fa))

### Documentation

* **README:** add description ([2c6a643e](https://github.com/MichaelSolati/geofirestore-core/commit/2c6a643e4de2482713e1eaf08a2f07087ee692ab))

### Build System

* add deploy action ([9926225a](https://github.com/MichaelSolati/geofirestore-core/commit/9926225a7d192465c30f02ac370b6cec6b6b82f8))

### Chores

* update `geokit` ([ea198451](https://github.com/MichaelSolati/geofirestore-core/commit/ea198451bad2d2050f32152560722864605cf068))
* add badges ([e9b3b7a7](https://github.com/MichaelSolati/geofirestore-core/commit/e9b3b7a73f1a162343372712a1d296a5533a6924))
* initial commit ([fc04ad6c](https://github.com/MichaelSolati/geofirestore-core/commit/fc04ad6c4b33a94f1cb9215128a3bc17b6b4e1bb))

## 4.0.1 (2020-06-16)

### Build System

* update firestore rules version ([52f39722](https://github.com/MichaelSolati/geofirestore/commit/52f39722071dd8ee45beeca057fd3d70334442dc))

### Chores

* update rules for viewers collection ([609202cb](https://github.com/MichaelSolati/geofirestore/commit/609202cb3cbdf34c0994a221e8d6aeca5b273bf9))

## 4.0.0 (2020-06-16)

### Code Refactoring

* simplify logic ([3e0cc7b2](https://github.com/MichaelSolati/geofirestore/commit/3e0cc7b26808f9771625efe08a65c4e5897f3a5c))
* use `g` instead of `.g` for geofirestore data ([9444cae0](https://github.com/MichaelSolati/geofirestore/commit/9444cae07cbb04959083e13904ecdb62407ead1a))
* flatten document structure so user data is top level ([e2ad5e5c](https://github.com/MichaelSolati/geofirestore/commit/e2ad5e5ce5def51d4c2c76993ca49881c1299019))

### Documentation

* **README:** add warning for v4.0.0 ([83af3c3d](https://github.com/MichaelSolati/geofirestore/commit/83af3c3d5e9afc27cc59882af57c42e7104771eb))
* **README:** update `Data Structure` section ([a3546a29](https://github.com/MichaelSolati/geofirestore/commit/a3546a29952daed6e362591082274d1e6d5b382c))

### Tests

* update tests for new data structure ([5a2e6693](https://github.com/MichaelSolati/geofirestore/commit/5a2e6693b78368476587d8b01c0191c54b89578d))

### Chores

* add upgrade directions and warning ([4cafcbb7](https://github.com/MichaelSolati/geofirestore/commit/4cafcbb7134a29e9b5ccc548b9ac4b611f8232c7))

## 3.6.0 (2020-06-08)

### Bug Fixes

* **GeoQuery:** fix `near` when `radius` is set to `0`, fixes [#178](https://github.com/MichaelSolati/geofirestore/pull/178) ([65db67fa](https://github.com/MichaelSolati/geofirestore/commit/65db67fa0aab2e8beaa0b88b11e4dbc1f050266d))

### Tests

* add tests ([2b5fb326](https://github.com/MichaelSolati/geofirestore/commit/2b5fb32616058db0d2f32ff17a4986a4790c80ed))

## 3.5.2 (2020-06-08)

### Documentation

* **README:** add links for badges ([bde3c166](https://github.com/MichaelSolati/geofirestore/commit/bde3c1669ca6771cddbf27c4cb09d23fdfc81172))

### Build System

* `--ignore-scripts` on `npm install` ([a78dc597](https://github.com/MichaelSolati/geofirestore/commit/a78dc597a52ea446bf234d04c7ae50f850c10b55))
* use `npm-cache` ([f14ab269](https://github.com/MichaelSolati/geofirestore/commit/f14ab269220f77df74406374c78a1dee9bba3a2a))

## 3.5.1 (2020-06-08)

### Features

* add issue template ([37c04989](https://github.com/MichaelSolati/geofirestore/commit/37c049896554460adcea529f269308e79eb5bf00))

### Bug Fixes

* **docs:** set typedoc to `0.15.0` ([8ce71a0f](https://github.com/MichaelSolati/geofirestore/commit/8ce71a0f42d16e60428bd9d09ad3751737e43e3b))

## 3.5.0 (2020-06-08)

### Bug Fixes

* set deploy on tag push and fix `firebase-tools` install ([ac410034](https://github.com/MichaelSolati/geofirestore/commit/ac41003457163bbb4a124e5f735c35cc0ab9c96f))
* **mocha:** exit tests ([886cd283](https://github.com/MichaelSolati/geofirestore/commit/886cd283bb2575c23e776e73b4ccd211c4d184bd))
* **mocha:** remove module from `tsconfig.json` ([84786da8](https://github.com/MichaelSolati/geofirestore/commit/84786da875199f985f5e5052e9e3bf799902db8f))
* **rollup:** add `module` override ([a45529eb](https://github.com/MichaelSolati/geofirestore/commit/a45529eba595f2b160a318760c3e5abb3653a148))

### Documentation

* **README:** update badges and compound queries documentation ([a90c653e](https://github.com/MichaelSolati/geofirestore/commit/a90c653eb2a8c48a6b675a80438cb2ac65f30438))

### Build System

* lint `/test` folder ([f00ff208](https://github.com/MichaelSolati/geofirestore/commit/f00ff20896ef83570645d1a2609ecb4fcffd5882))
* move to GitHub Actions for CI ([1bc2014c](https://github.com/MichaelSolati/geofirestore/commit/1bc2014cd600df9b938b10aa9b80b32c22159164))
* **deps:** bump websocket-extensions from 0.1.3 to 0.1.4 ([#177](https://github.com/MichaelSolati/geofirestore/pull/177)) ([91f00715](https://github.com/MichaelSolati/geofirestore/commit/91f007153a6f867fe50db22d253d06f7508f2d6f))

### Chores

* **viewers:** update viewers example ([95107175](https://github.com/MichaelSolati/geofirestore/commit/95107175e16203899940d9210f1ce49c33179ee8))
* update dependencies and build ([0d892c96](https://github.com/MichaelSolati/geofirestore/commit/0d892c96d23f0b2f95d4b00b8fe87944d1b237eb))
* re-add Firebase to license ([1aab19cd](https://github.com/MichaelSolati/geofirestore/commit/1aab19cd01a29b966515d1ce55cc34f8e1e2c6ff))

## 3.4.3 (2020-05-04)

### Documentation

* update ci url ([170fe26d](https://github.com/MichaelSolati/geofirestore/commit/170fe26d2b398fc6cb5d72e138349b33903334b5))

## 3.4.2 (2020-05-04)

### Build System

* **deps:** bump jquery from 3.4.1 to 3.5.0 ([#172](https://github.com/MichaelSolati/geofirestore/pull/172)) ([326ddaa1](https://github.com/MichaelSolati/geofirestore/commit/326ddaa13bbdbb6f4511afcce1ae0ba5b326776d))
* **deps:** bump acorn from 6.4.0 to 6.4.1 ([419e62ef](https://github.com/MichaelSolati/geofirestore/commit/419e62ef0d05c66bfbd0f280817f134ecbd1006a))

### Tests

* update linter ([b1ea40cd](https://github.com/MichaelSolati/geofirestore/commit/b1ea40cdd0ea4b2145356801702b8e56473e84e5))

### Chores

* update GitHub repository ([b8a315c8](https://github.com/MichaelSolati/geofirestore/commit/b8a315c8a1fd6a87110fd38ab8f13727b883aba7))
* update dependencies ([02f42a5e](https://github.com/MichaelSolati/geofirestore/commit/02f42a5e0cebd6b184c6d5260bab9a549a90a0ea))

## 3.4.1 (2020-01-21)

### Bug Fixes

* **typescript:** rollback to typescript 3.6.x, fixes [#156](https://github.com/MichaelSolati/geofirestore/pull/156) ([21b40d62](https://github.com/MichaelSolati/geofirestore/commit/21b40d629319516d3f5f38e6333de9c92556b182))

## 3.4.0 (2020-01-16)

### Features

* expose `native` classes ([29ef5c4a](https://github.com/MichaelSolati/geofirestore/commit/29ef5c4ade42ce4ce2ffa414d09c0fb8a16f04a5))

### Bug Fixes

* set `postinstall` to `pretest` for npm installs ([1fa16169](https://github.com/MichaelSolati/geofirestore/commit/1fa16169767f9c2dd9d1e5d2000d5609430bba35))

### Documentation

* fix typo ([6548096e](https://github.com/MichaelSolati/geofirestore/commit/6548096ed5bdc29c68381c5b3d3154b2ff09be09))
* fix typo in README ([bd8a9389](https://github.com/MichaelSolati/geofirestore/commit/bd8a938904c49ef0bb23815bc4737c5ceccae93c))
* **README:** add example to add a GeoDocument, fixes [#134](https://github.com/MichaelSolati/geofirestore/pull/134) ([e7c5d136](https://github.com/MichaelSolati/geofirestore/commit/e7c5d1362cf2a4284385a442d7fef3a455f4d465))

### Build System

* **deps:** bump mixin-deep from 1.3.1 to 1.3.2 ([1ba81a18](https://github.com/MichaelSolati/geofirestore/commit/1ba81a180bd3e752d91b525c29ad87e56d3d18e7))
* **deps:** bump mixin-deep from 1.3.1 to 1.3.2 ([676f0794](https://github.com/MichaelSolati/geofirestore/commit/676f0794d9d2483677b67530f10dcaa4dfa64549))

### Tests

* fix typing issues in tests ([d2131b5e](https://github.com/MichaelSolati/geofirestore/commit/d2131b5ef0cae26fabbc5a19294edc8cc45a4117))

### Chores

* loosen and update dependencies, use google typescript style guide ([9d848d75](https://github.com/MichaelSolati/geofirestore/commit/9d848d75c203b2ffc5894772a3b5f38c1971befb))
* add `project.json` for firebaseopensource.com ([e0500546](https://github.com/MichaelSolati/geofirestore/commit/e05005464d16bc4538c4eacaedac72332af4ba6f))
* update dependencies ([e29f80d7](https://github.com/MichaelSolati/geofirestore/commit/e29f80d74ce3cc91b77bcc494fee745c9f9a03c9))

## 3.3.1 (2019-05-16)

### Bug Fixes

* **GeoQuery:** check if typeof `_radius` is "undefined" incase it is set to 0, fixes [#102](https://github.com/MichaelSolati/geofirestore/pull/102) ([62682118](https://github.com/MichaelSolati/geofirestore/commit/626821187c49c66ce23c6a146b872eee58b58295))

### Documentation

* **README:** update CDN and import sample ([256df9b7](https://github.com/MichaelSolati/geofirestore/commit/256df9b7107a50a161a4d354510bc99d442d1bf0))

### Build System

* copy modified `protobufjs` module into `@firebase/firestore`'s node modules ([6b05ccfc](https://github.com/MichaelSolati/geofirestore/commit/6b05ccfc320fab9c728870290f532dbc8ed19653))

### Chores

* extend support for firebase 6.x.x ([d0080f1a](https://github.com/MichaelSolati/geofirestore/commit/d0080f1ac0e57f9022b61e820b0b5c8c983c70ce))

## 3.3.0 (2019-04-23)

### Features

* **findCoordinates:** `findCoordinatesKey` now `findCoordinates` as it returns GeoPoint rather than the key of the GeoPoint, can also find embedded keys, fixes [#88](https://github.com/MichaelSolati/geofirestore/pull/88) ([94161a4e](https://github.com/MichaelSolati/geofirestore/commit/94161a4e996ec4c9cb93c58201b67793e4b785b3))

### Bug Fixes

* very small typo in README ([69c9ae19](https://github.com/MichaelSolati/geofirestore/commit/69c9ae19c41aeba620815db035ea8a3e38adebc8))
* very small typo in README ([f2266663](https://github.com/MichaelSolati/geofirestore/commit/f2266663d37e3da7c88b1d49327965600af49021))

### Code Refactoring

* **examples:** update viewers firebase version and separate add/update functions ([f90c4cab](https://github.com/MichaelSolati/geofirestore/commit/f90c4cab381e29c8d9345973ad90c53512c35257))

### Chores

* tighten firestore rules ([941a8dd8](https://github.com/MichaelSolati/geofirestore/commit/941a8dd8dfd73400b005d3f96f7fbdadca7b6d74))

## 3.2.3 (2019-03-26)

### Bug Fixes

* sanitize `customKey` in `set` methods ([cee17d76](https://github.com/MichaelSolati/geofirestore/commit/cee17d76475a39738df2b719f82fcf1236b00232))

### Code Refactoring

* **test:** lint test code ([1ed836a3](https://github.com/MichaelSolati/geofirestore/commit/1ed836a3295cadfa25bfa01c356375227d36cf91))

## 3.2.2 (2019-02-17)

### Bug Fixes

* **react-native-firebase:** check if `docChanges` is an array ([fc1622e4](https://github.com/MichaelSolati/geofirestore/commit/fc1622e41a6afb9aa98c2be85e3b9bcd354506b4))

## 3.2.1 (2019-02-11)

### Bug Fixes

* **travis:** fix `after_deploy` script ([eaef13ef](https://github.com/MichaelSolati/geofirestore/commit/eaef13efced565bd3bde743c0388a33384484313))

### Chores

* **package.json:** update homepage ([52df32b2](https://github.com/MichaelSolati/geofirestore/commit/52df32b2543ac974d1163fec52a502ddf838bd63))

## 3.2.0 (2019-02-10)

### Features

* **GeoTransaction:** add remaining transaction functions ([6b1bbb8b](https://github.com/MichaelSolati/geofirestore/commit/6b1bbb8bb60260ff63dac0a4592d2fa95a34714b))
* **GeoTransaction:** add delete function ([e48a7427](https://github.com/MichaelSolati/geofirestore/commit/e48a742728c6ae2987deb802cf9b25c377aca9d8))
* **GeoTransaction:** stub GeoTransaction class ([0b68729e](https://github.com/MichaelSolati/geofirestore/commit/0b68729eaac78d57a8a379ff561c03fe47451e9e))

### Bug Fixes

* **GeoFirestoreTypes:** ignore `no-shadowed-variable` tslint rule, fixes [#83](https://github.com/MichaelSolati/geofirestore/pull/83) ([5e8684e5](https://github.com/MichaelSolati/geofirestore/commit/5e8684e5cb4319b7ec14cef57994c9fb38133836))

### Code Refactoring

* **GeoDocumentReference:** reorder functions ([cc8cf1bf](https://github.com/MichaelSolati/geofirestore/commit/cc8cf1bfe8f3eb82205e781209077e3f0a181b5f))
* **GeoQuery:** where() -> startAt() ([51be1b20](https://github.com/MichaelSolati/geofirestore/commit/51be1b20075f2bbbab7fc3424f06af9ce5997849))

### Documentation

* add details to `README.md` and a code example for `runTransaction` ([167e0728](https://github.com/MichaelSolati/geofirestore/commit/167e0728d3fe1610bb817e9572e771e175606018))

### Build System

* **rollup:** change copy plugin for `GeoFirestoreTypes.ts` ([2a585845](https://github.com/MichaelSolati/geofirestore/commit/2a585845e1b6fe1682c22e9380629cef3e591031))

### Tests

* **GeoTransaction:** adjust timing of promise resolution, fixes [#72](https://github.com/MichaelSolati/geofirestore/pull/72) ([4d668500](https://github.com/MichaelSolati/geofirestore/commit/4d668500ec0c0624d657b1900f9fcae06f6dfde8))
* **GeoTransaction:** bring coverage to 100% ([b9a63743](https://github.com/MichaelSolati/geofirestore/commit/b9a63743c7901febc4653be2e27551a4fe40c35f))
* **GeoFirestore:** add tests for `runTransaction` ([23f59ce8](https://github.com/MichaelSolati/geofirestore/commit/23f59ce85640ed7b78e66ec239e5936894b90e6b))

### Chores

* update dependencies ([ca387c00](https://github.com/MichaelSolati/geofirestore/commit/ca387c0004b06f2f9a879ea42e9e9c599721326b))

## 3.1.0 (2019-01-19)

### Features

* **GeoQuery:** expose limit function, fixes [#68](https://github.com/MichaelSolati/geofirestore/pull/68) [#26](https://github.com/MichaelSolati/geofirestore/pull/26) [#8](https://github.com/MichaelSolati/geofirestore/pull/8) ([5fb5de08](https://github.com/MichaelSolati/geofirestore/commit/5fb5de08833a6fe447a48b848e8baef8c7212767))

### Bug Fixes

* **GeoJoinerOnSnapshot:** remove unchanged docs from ([133e3d60](https://github.com/MichaelSolati/geofirestore/commit/133e3d603c2b7a63b60c5383f1131b0e44b2e5cc))
* **GeoJoinerOnSnapshot:** return properly computed `oldIndex` and `newIndex` ([ad9c657b](https://github.com/MichaelSolati/geofirestore/commit/ad9c657b6a7968695e1fd8f0f137cb02c2157584))

### Documentation

* **README:** added limitations, fixes [#75](https://github.com/MichaelSolati/geofirestore/pull/75) ([aa5e320f](https://github.com/MichaelSolati/geofirestore/commit/aa5e320fb2d6ef422527c55f826e3b29bf1fb836))
* **README:** Added limitations ([659e2310](https://github.com/MichaelSolati/geofirestore/commit/659e2310413b18fe624ec90f5c0ff8c1ee70d363))

### Tests

* **GeoQuery:** add tests for new `limit` method ([d524789c](https://github.com/MichaelSolati/geofirestore/commit/d524789c8f27fc5d95e6fedd32600098d1bf37bb))

## 3.0.2 (2019-01-15)

### Bug Fixes

* **GeoJoinerOnSnapshot:** emit snapshot on empty queries and update docs array when doc removed, fixes [#73](https://github.com/MichaelSolati/geofirestore/pull/73) ([85f2e260](https://github.com/MichaelSolati/geofirestore/commit/85f2e2605ac69a08c6653a53ae8160e3f151883f))

### Chores

* update dev dependencies ([92a4c7b6](https://github.com/MichaelSolati/geofirestore/commit/92a4c7b6fda2b0b6c4081dd6dcea77570f289259))

## 3.0.1 (2019-01-03)

### Documentation

* **README:** fix typo and add dependency badge, fixes [#69](https://github.com/MichaelSolati/geofirestore/pull/69) ([55fd7bd3](https://github.com/MichaelSolati/geofirestore/commit/55fd7bd39c6276c069d4c22bb12d819299e81b54))

### Chores

* update dev dependencies ([b2ae17f4](https://github.com/MichaelSolati/geofirestore/commit/b2ae17f44cde95e421a45412122c9332907e9815))

## 3.0.0 (2019-01-02)

### Features

* **GeoJoinerGet:** move join logic of `get` functions to own class with logic to filter out items not in radius of query ([5716654a](https://github.com/MichaelSolati/geofirestore/commit/5716654a63078d3a5f852a4a3d5a34a9d9fe4f55))
* **GeoJoinerOnSnapshot:** add ability to join `GeoQuerySnapshot` events from `onSnapshot` ([ba829244](https://github.com/MichaelSolati/geofirestore/commit/ba8292448c15612fa880ddb6079bea817c8e5b53))
* **GeoDocumentSnapshot:** add GeoDocumentSnapshot for for doc references and queries ([1abb499b](https://github.com/MichaelSolati/geofirestore/commit/1abb499b0147144fc5c7c0ea386217cddffe4203))
* **GeoDocumentReference:** add GeoDocumentReference for returns of doc and add ([9a5af9a5](https://github.com/MichaelSolati/geofirestore/commit/9a5af9a54aa463aec84dd436d29bcc9ad3f34e06))
* **GeoQuery:** implement remaining Firestore Query functions ([3cd3e0e3](https://github.com/MichaelSolati/geofirestore/commit/3cd3e0e33efe28d9f6a8dcc69d8bde70ced91701))
* **GeoWriteBatch:** add batch functionality to geofirestore ([f01de430](https://github.com/MichaelSolati/geofirestore/commit/f01de430bb6cdf8e924980afd2feb91519787825))
* **GeoQuerySnapshot:** filter out locations not in query ([b0ce13cb](https://github.com/MichaelSolati/geofirestore/commit/b0ce13cb317af14dd5b671695d618415b299ad7d))
* **GeoFirestore:** start rewrite to better align library to firestore sdk ([bf1d4273](https://github.com/MichaelSolati/geofirestore/commit/bf1d4273170e593ddef1da0d2c0fcbeef0e88586))

### Bug Fixes

* **GeoFirestoreTypes:** DocumentChange `doc` should return QueryDocumentSnapshot ([3b2e5d6c](https://github.com/MichaelSolati/geofirestore/commit/3b2e5d6cfc051c77c88e81471ccb58f929eeba9d))
* **GeoDocumentReference:** fix update function to use encodeUpdateDocument util function ([97baf212](https://github.com/MichaelSolati/geofirestore/commit/97baf212f41442264190806f7523fcdb7daa9864))
* **GeoWriteBatch:** fix update function to use fieldNames ([e27e668a](https://github.com/MichaelSolati/geofirestore/commit/e27e668ad89bb83bc6096fb93e147b0a584cf365))

### Code Refactoring

* small change to `onSnapshot` and how geoqueries are generated ([7beffe69](https://github.com/MichaelSolati/geofirestore/commit/7beffe691588fa9db871cde3e95554624e141230))
* simply GeoFirestoreTypes and remove incompatible GeoQuery functions ([0edef6de](https://github.com/MichaelSolati/geofirestore/commit/0edef6de4a1bf374c9e52606725a59a520376714))
* **GeoQuery:** remove unneeded function ([76fa5af1](https://github.com/MichaelSolati/geofirestore/commit/76fa5af10ed8b4aca8348380c7e991cc42919df3))
* **GeoFirestoreTypes:** rename and put together all interfaces into GeoFirestoreTypes ([9141fb37](https://github.com/MichaelSolati/geofirestore/commit/9141fb373dedcfd9006ef087a9c1c39efd8af3bb))

### Documentation

* update README.md to reference https://geofirestore.com, as well as other tweaks ([d07efafc](https://github.com/MichaelSolati/geofirestore/commit/d07efafc765ba1ee7037c287207ef1564e34a3e7))
* fix up docs and max all lines to 140 characters ([06af76c7](https://github.com/MichaelSolati/geofirestore/commit/06af76c77f9d4af56a5e9216ff33b9dc7a435eae))

### Tests

* **GeoJoinerOnSnapshot:** increase code coverage ([27803b3a](https://github.com/MichaelSolati/geofirestore/commit/27803b3a6eb8616268a4328f654d39da1f009bfb))
* **utils:** add code coverage for utils ([7872c290](https://github.com/MichaelSolati/geofirestore/commit/7872c290b406ca7d92ff3bae4bfc324e3d213357))
* **GeoDocumentSnapshot:** bring coverage to 100% ([5caa5b10](https://github.com/MichaelSolati/geofirestore/commit/5caa5b1008618fb7e59e7a2cbb57d7264f21f0b7))
* **GeoDocumentReference:** increase code coverage ([e9811ad1](https://github.com/MichaelSolati/geofirestore/commit/e9811ad13c989cf0b920ec1ff0b0dfb27e95d9d7))
* **GeoQuerySnapshot:** bring coverage to 100% ([51122f9d](https://github.com/MichaelSolati/geofirestore/commit/51122f9d1a13ae5105ee17a218ebe8d6ebf11e09))
* **GeoQuery:** bring coverage to 100% ([6252222b](https://github.com/MichaelSolati/geofirestore/commit/6252222b569fbb159b69949800e705d29131d0aa))
* **GeoQuery:** add basic tests for GeoQuery ([56cc5c44](https://github.com/MichaelSolati/geofirestore/commit/56cc5c44d0217e3f9a4a3f96a1da31c6bc76e351))
* **GeoCollectionReference:** bring coverage to 100% ([47a17f6e](https://github.com/MichaelSolati/geofirestore/commit/47a17f6e0a938b4d5328a6594876c94bff7939c0))
* **GeoWriteBatch:** create basic tests for GeoWriteBatch ([687c3061](https://github.com/MichaelSolati/geofirestore/commit/687c306153f434bcc59b1c1739e98b9954fecc78))
* **GeoFirestore:** add basic tests for new GeoFirestore ([74f97d75](https://github.com/MichaelSolati/geofirestore/commit/74f97d75d40b283856cd1ef10128bfffd8f47911))

### Chores

* **README:** add some badges ([d1f2c220](https://github.com/MichaelSolati/geofirestore/commit/d1f2c220157dc9065bb914b575d5c314a0169ef7))
* **README:** update badges ([bb2aa25f](https://github.com/MichaelSolati/geofirestore/commit/bb2aa25fa6bc5e23d6d4805a982b35fa0a056926))
* **examples:** update viewers example ([aed1a369](https://github.com/MichaelSolati/geofirestore/commit/aed1a36903717ae8aa15f3993d46adf6b86944c9))
* update dependencies and typings ([36cd49d3](https://github.com/MichaelSolati/geofirestore/commit/36cd49d33bbaa1c2f116c00abccb3d551a3512ee))
* generate and deploy docs site ([5273128f](https://github.com/MichaelSolati/geofirestore/commit/5273128f8dad518de10130808d44fa9b99931afd))

## 2.4.0 (2018-12-31)

### Features

* **GeoFirestoreQuery:** add `error` listener for `on` function, fixes [#60](https://github.com/MichaelSolati/geofirestore/pull/60) ([b01d6906](https://github.com/MichaelSolati/geofirestore/commit/b01d69069505879e35c3964ead4b3954182a61f5))

### Code Refactoring

* **GeoFirestoreQuery:** use `where` instead of `startAt` and `endAt`, fixes [#63](https://github.com/MichaelSolati/geofirestore/pull/63) ([f475fa01](https://github.com/MichaelSolati/geofirestore/commit/f475fa0100b5d4153f6cd01620c6c16a3cb930da))

## 2.3.0 (2018-12-17)

### Features

* **GeoFirestore:** add ability to update documents, fixes [#52](https://github.com/MichaelSolati/geofirestore/pull/52) ([555c9bc4](https://github.com/MichaelSolati/geofirestore/commit/555c9bc48bfc35fd281168ad7bfdb64a7f4fbf38))
* **GeoFirestore:** add ability to update documents ([2f0b127e](https://github.com/MichaelSolati/geofirestore/commit/2f0b127eb7e8c2e04de06beba827a2e671ec7922))
* **GeoFirestore:** add ability to update documents ([d0a327df](https://github.com/MichaelSolati/geofirestore/commit/d0a327df96880cd4e287ae6883416cffe5d49e4c))

### Code Refactoring

* **utils:** remove unused import, restore findCoordinatesKey ([324aa960](https://github.com/MichaelSolati/geofirestore/commit/324aa9604d6e9419711eac77d1014706eafe3791))
* **GeoFirestore:** remove merge from batch.set ([7ed3586b](https://github.com/MichaelSolati/geofirestore/commit/7ed3586b895fc36d5ebf5a4f51a899bd5ffdfec1))

### Documentation

* **GeoFirestore:** add docs for `update` function of `GeoFirestore` ([869e1893](https://github.com/MichaelSolati/geofirestore/commit/869e189368ce1312d178241bee40fe6cb3a1f46f))

### Styles

* private method _ & alphabetical order ([716eda9e](https://github.com/MichaelSolati/geofirestore/commit/716eda9ed356cb1a078f6fc9fe1385b37973c6af))
* **geoFirestore:** TS Lint ([d4ed971b](https://github.com/MichaelSolati/geofirestore/commit/d4ed971b7cc81017670f85770adf7b142d04495e))

### Tests

* **GeoFirestore:** Corrected some EBKAC ([c9bf4f35](https://github.com/MichaelSolati/geofirestore/commit/c9bf4f351d907e5a4bf15d2916acda002f4d7f40))
* **GeoFirestore:** removed exit(); ([a739d254](https://github.com/MichaelSolati/geofirestore/commit/a739d25438c69f42384b7d71eafd6fa6ed86454c))
* **GeoFirestore:** add tests for `update`,validateDoc..HasCoordinates` ([77915930](https://github.com/MichaelSolati/geofirestore/commit/77915930cf7071220f05f90987738c80f073ae92))

## 2.2.3 (2018-11-15)

### Bug Fixes

* **lint:** resolve linting issues in some firebase projects, fixes [#48](https://github.com/MichaelSolati/geofirestore/pull/48) ([a9fe161a](https://github.com/MichaelSolati/geofirestore/commit/a9fe161a377425d18806f0f470c22f8d46a7666a))

### Chores

* **README:** update badges ([dfc9f1ba](https://github.com/MichaelSolati/geofirestore/commit/dfc9f1ba4f55cc054c161e2561fb2000fb649725))
* update firebase settings and dependencies ([2b95d766](https://github.com/MichaelSolati/geofirestore/commit/2b95d766bd7fb5fa92ba0b7ada859468cca62999))
* update `README.md` ([d55b979a](https://github.com/MichaelSolati/geofirestore/commit/d55b979ac8d8d07a7d3b3b67ee85f44915a39d66))
* rename `COMMITS.md` to `CONTRIBUTING.md` ([f37e95ee](https://github.com/MichaelSolati/geofirestore/commit/f37e95ee305fe3e0f82c5b290f04caa8fba513c8))
* **LICENSE:** update license ([7dc3064e](https://github.com/MichaelSolati/geofirestore/commit/7dc3064e674497334d0b2a47f767b1aefafcd59c))
* **COC:** add a Code of Conduct ([e018ddba](https://github.com/MichaelSolati/geofirestore/commit/e018ddba42a5476669a7536d6ede378c8f508a1a))

## 2.2.2 (2018-10-10)

### Documentation

* update docs around query functions ([073991f4](https://github.com/MichaelSolati/geofirestore/commit/073991f4b5d4fe72e93a5125ab202c7ab2d4cfe5))

## 2.2.1 (2018-09-25)

### Code Refactoring

* **GeoFirestoreQuery:** move around event firing and fix typing ([ff5fa228](https://github.com/MichaelSolati/geofirestore/commit/ff5fa22873ea42f341b0b8cf33caa9cba144dc05))

### Chores

* update dependencies ([504d7e09](https://github.com/MichaelSolati/geofirestore/commit/504d7e094d297741e1710153db80f3ce4ab689f4))

## 2.2.0 (2018-09-17)

### Features

* **GeoFirestore:** add ability to use  with persistence options, fixes [#31](https://github.com/MichaelSolati/geofirestore/pull/31) ([9e2a2e40](https://github.com/MichaelSolati/geofirestore/commit/9e2a2e403e9b22477fd879855352c6d4da7032bd))

## 2.1.2 (2018-08-24)

### Bug Fixes

* **firebase-admin:** fix docChanges prop/method issue while adding more extensive typing ([8c1d77f5](https://github.com/MichaelSolati/geofirestore/commit/8c1d77f5c6bf6c87bebf2330863c9fe7619f3e35))

### Chores

* **node:** add node typings ([344602f0](https://github.com/MichaelSolati/geofirestore/commit/344602f0012bf49e873a7bae673ae438076c1acb))

## 2.1.1 (2018-08-08)

### Bug Fixes

* resolve cloud typings, fixes [#22](https://github.com/MichaelSolati/geofirestore/pull/22) ([4496b16c](https://github.com/MichaelSolati/geofirestore/commit/4496b16cfe82bc9fd2bd08ba3d680af9376cdd12))

### Build System

* add lint to travis ([8318f861](https://github.com/MichaelSolati/geofirestore/commit/8318f861ff349f669f44b846f65376c870330259))

## 2.1.0 (2018-08-07)

### Features

* add support for firebase-admin sdk, fixes [#9](https://github.com/MichaelSolati/geofirestore/pull/9) ([8a763041](https://github.com/MichaelSolati/geofirestore/commit/8a763041591aed6836459c853ab6b927cf83298d))
* **query:** add ability to write custom query function for GeoFirestoreQuery ([05bccde5](https://github.com/MichaelSolati/geofirestore/commit/05bccde507f94a230c986cc8ea70240e8671e0fe))

### Bug Fixes

* **test:** fix a `remove` test for GeoFirestore ([521adabe](https://github.com/MichaelSolati/geofirestore/commit/521adabea0f4cb05ea821830655f05a4befc3463))
* **validateCriteria:** check QueryCriteria's query to ensure it is of a valid type ([4c299c80](https://github.com/MichaelSolati/geofirestore/commit/4c299c807d876970df36dde50d6b56286b5c78ab))

### Performance Improvements

* **examples:** throttle queries to Firestore ([be8ab9a5](https://github.com/MichaelSolati/geofirestore/commit/be8ab9a52af9dc075ec3f1e1c4acbd3cac6e73f8))

### Documentation

* **GeoFirestoreQuery:** add docs for `query` function of `GeoFirestoreQuery`'s `GeoFirestoreObj`, fixes [#8](https://github.com/MichaelSolati/geofirestore/pull/8) ([79976caf](https://github.com/MichaelSolati/geofirestore/commit/79976cafc45b40b826f929cc199f22efe571b86a))
* add example application as well as site deployment ([1192262a](https://github.com/MichaelSolati/geofirestore/commit/1192262a99ce2a8b68a869ba0ef05e007dca6119))

### Tests

* **GeoFirestoreQuery:** add tests for `_queryToString` and `_stringToQuery` ([44677f0c](https://github.com/MichaelSolati/geofirestore/commit/44677f0cacf1eed0572c51f0f52bbcc75fdcded5))
* **GeoFirestoreQuery:** use consts for query comparisons ([72531203](https://github.com/MichaelSolati/geofirestore/commit/7253120398b1fa7d595e0980981d53d2d609a584))
* **GeoFirestoreQuery:** add coverage for `query` function of QueryCriteria ([01cc594c](https://github.com/MichaelSolati/geofirestore/commit/01cc594c2051a3803de0b4673bc1c844e08f1d2a))
* expand coverage for util functions ([12b10e59](https://github.com/MichaelSolati/geofirestore/commit/12b10e593781fb64cc366f9a7ba6e20bbcfdfecb))
* **GeoFirestore:** write better `remove` function tests ([e6b77890](https://github.com/MichaelSolati/geofirestore/commit/e6b77890b474ea008c510717eed556d72071df7a))
* **GeoFirestore:** add coverage for `remove` function ([da11c3b3](https://github.com/MichaelSolati/geofirestore/commit/da11c3b3e479d18e321aa031a9704f7ce880bb06))

### Chores

* update dependencies ([346cd080](https://github.com/MichaelSolati/geofirestore/commit/346cd08088b92268097fb8467e4c51835725b06b))
* fix coveralls badge in README ([a1843f9e](https://github.com/MichaelSolati/geofirestore/commit/a1843f9ef151ae8672b8c34f8f22c5f80e7c215a))

## 2.0.2 (2018-07-23)

### Code Refactoring

* remove external dependency of firebase ([df31a871](https://github.com/MichaelSolati/geofirestore/commit/df31a871a62a8836d9905ccf108e1ee6b4c26113))

### Documentation

* **README:** stop referencing `location` where `document` should be used ([72cc61af](https://github.com/MichaelSolati/geofirestore/commit/72cc61afdfb9e3f92b5f554e8fdea42231dacf3b))

### Build System

* add coveralls to testing process ([e670b279](https://github.com/MichaelSolati/geofirestore/commit/e670b279e072c00709968a9b3e6849cfcf5e98c5))

## 2.0.1 (2018-07-23)

### Code Refactoring

* modify how firestore is imported ([8525def6](https://github.com/MichaelSolati/geofirestore/commit/8525def6418a2e71a632a874413fe88b69581a61))

### Documentation

* Fix minor typos in README.md ([1ed6d659](https://github.com/MichaelSolati/geofirestore/commit/1ed6d65993da7e12387181463029b649fe88173d))

### Build System

* set browser build to iife ([7b0df7f0](https://github.com/MichaelSolati/geofirestore/commit/7b0df7f0d6d39ba5d73e55d0171c37d26013bf0d))

## 2.0.0 (2018-07-18)

### Features

* **query:** add 'on_modified' event, this fixes [#7](https://github.com/MichaelSolati/geofirestore/pull/7) ([8a69d9e8](https://github.com/MichaelSolati/geofirestore/commit/8a69d9e83664782dce00df4300ce36ea2f6c6b22))
* **query:** return document instead of just coordinates ([94fdc711](https://github.com/MichaelSolati/geofirestore/commit/94fdc711d040a4808be1946565af2cfdaf043270))
* **add:** add ability to add/insert documents without set ([1663b0e1](https://github.com/MichaelSolati/geofirestore/commit/1663b0e1777093658ad16b90d975db295a980adc))
* **set:** update set function to use GeoPoints ([5cf04fbd](https://github.com/MichaelSolati/geofirestore/commit/5cf04fbd445442fe8fe7c50aaae1c35df34d923b))
* **remove:** update remove function to no longer depend on set function ([51814436](https://github.com/MichaelSolati/geofirestore/commit/51814436b61e1275e4ff85d17bf44d5e4954822e))
* **get:** update get function to reflect new GeoFirestoreObj type ([ec4ac975](https://github.com/MichaelSolati/geofirestore/commit/ec4ac975feb9a278344a240863dbed79509d87a7))

### Bug Fixes

* tweak some validations ([7303a350](https://github.com/MichaelSolati/geofirestore/commit/7303a350d4097fb678578f815e41fe601a07755d))

### Code Refactoring

* **GeoFirestoreQuery:** use Maps instead of Objects as well as general clean up ([2263bccd](https://github.com/MichaelSolati/geofirestore/commit/2263bccda9fa8bbe6a7e93c605e07b30060af94b))

### Documentation

* update docs ([f040e981](https://github.com/MichaelSolati/geofirestore/commit/f040e98190572d3c62f1661713c59299e7683573))

### Build System

* change build to use rollup ([dddb80a2](https://github.com/MichaelSolati/geofirestore/commit/dddb80a287d53efab9e5d598b5ce5f0647c402a2))
* configure npm deploy for master AND tag ([7fd7c539](https://github.com/MichaelSolati/geofirestore/commit/7fd7c539f6344c7ed1754fd6e479c5336ee2e8e2))

### Tests

* update tests for new structure ([37600fb6](https://github.com/MichaelSolati/geofirestore/commit/37600fb6a9de903f144733f014fdb07490655e0d))

### Chores

* **release:** minor version release ([81a9d979](https://github.com/MichaelSolati/geofirestore/commit/81a9d979d2857bd7374f0728952fd5707475cb80))
* lock to firebase 5.x.x ([8779a2c7](https://github.com/MichaelSolati/geofirestore/commit/8779a2c762314aaf1f3c34042caefaa08cfaee0f))
* bump firebase to v5.x.x ([1442de38](https://github.com/MichaelSolati/geofirestore/commit/1442de38fb667c1c3a13f0a08e8affda4bb15087))

## 1.2.0 (2018-05-29)

### Chores

* lock to firebase 5.x.x ([295e9f7b](https://github.com/MichaelSolati/geofirestore/commit/295e9f7b3dd3aae227dcca089bb13cfefb0a2d40))
* update dependencies ([b45d9e8e](https://github.com/MichaelSolati/geofirestore/commit/b45d9e8e6998b2391a9c9ad55d658e2eeb5ade03))

## 1.1.1 (2018-05-24)

### Bug Fixes

* **scripts:** remove postinstall script ([d2712d36](https://github.com/MichaelSolati/geofirestore/commit/d2712d36e8edd067540d5e0fdc7948c93ccf6a7c))

## 1.1.0 (2018-05-24)

### Features

* **firestore:** early implementation of geofirestore ([51e76bda](https://github.com/MichaelSolati/geofirestore/commit/51e76bdaeef3bad607f134498d8a92301efc436e))

### Bug Fixes

* **firestore:** set data from snapshot to variable to pass into decode ([e750c65f](https://github.com/MichaelSolati/geofirestore/commit/e750c65f23947de979ec359b365d47e70bfefd31))
* **firestore:** fix single location removal by set function ([ffb377aa](https://github.com/MichaelSolati/geofirestore/commit/ffb377aab702dc80e45006b5dd1daf8f6f0dbee7))

### Code Refactoring

* renamed folders and small tweaks ([261445e6](https://github.com/MichaelSolati/geofirestore/commit/261445e60ea2179f4735639f4b6c835bbbb6a354))
* change vars to consts and use in instead of hasOwnProperty ([4a0d3127](https://github.com/MichaelSolati/geofirestore/commit/4a0d31278e85aa86d8ac4765f0f81d3474563bbf))

### Build System

* include dist in npm deploy ([0fe8aca3](https://github.com/MichaelSolati/geofirestore/commit/0fe8aca3da0069b607119839519b37fea045a484))

### Tests

* **firestore:** modify "'key_exited' registrations can be cancelled" timing ([b5da5ee4](https://github.com/MichaelSolati/geofirestore/commit/b5da5ee427e5665a0afd76c8e119e027b39dc10d))
* **firestore:** implement test against realtime db to firestore ([b73d800e](https://github.com/MichaelSolati/geofirestore/commit/b73d800e48a0382465b7d7c1a28ddab448b7540b))
* increase mocha timeout ([aa7b084e](https://github.com/MichaelSolati/geofirestore/commit/aa7b084eb6020e6169576f99baf6bf1c2486d3bf))
* reintroduce coveralls support with tweaks ([361fc5b4](https://github.com/MichaelSolati/geofirestore/commit/361fc5b4cb605678d2a933d43d539f4d7766f17c))
* fix tests for geofire callbacks and implement for geofirestore ([8c007d81](https://github.com/MichaelSolati/geofirestore/commit/8c007d81fba67dda70c7ba6b3511f3756eb182ab))
* **geofirestore:** check location against array instead of object ([dd93bcde](https://github.com/MichaelSolati/geofirestore/commit/dd93bcde90bf33848dea9ccd2ff5678cd9b9ebb9))

### Chores

* add scripts to generate changelogs and update version ([3b90de44](https://github.com/MichaelSolati/geofirestore/commit/3b90de4455a81307c95387528c2e3c6f9cc9ec4e))
* add commit guidline and update readme to include contributing section ([6c519ad5](https://github.com/MichaelSolati/geofirestore/commit/6c519ad55a9211eb10441bfa4f30528cf5350fb8))
* repurpose as a geofirestore npm package ([f887310c](https://github.com/MichaelSolati/geofirestore/commit/f887310c00faa3b723fac0185926c92687cb6196))
