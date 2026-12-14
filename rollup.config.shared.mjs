import {readFileSync} from 'node:fs';
import {URL} from 'node:url';

import resolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import typescript from '@rollup/plugin-typescript';

const onwarn = (warning, rollupWarn) => {
  if (warning.code !== 'CIRCULAR_DEPENDENCY') {
    rollupWarn(warning);
  }
};

export function createRollupConfig(metaUrl, external) {
  const pkg = JSON.parse(
    readFileSync(new URL('./package.json', metaUrl), 'utf8')
  );

  return [
    {
      input: 'src/index.ts',
      output: [
        {file: pkg.main, format: 'cjs'},
        {file: pkg.module, format: 'es'},
      ],
      external,
      plugins: [
        typescript({
          tsconfig: './tsconfig.build.json',
          declaration: false,
          declarationMap: false,
        }),
      ],
      onwarn,
    },
    {
      input: 'src/index.ts',
      output: {
        file: pkg.browser,
        format: 'umd',
        name: 'window',
        extend: true,
      },
      external: ['@types/node'],
      plugins: [
        typescript({
          tsconfig: './tsconfig.build.json',
          declaration: false,
          declarationMap: false,
        }),
        resolve(),
        terser(),
      ],
      onwarn,
    },
  ];
}
