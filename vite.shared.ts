import {
  copyFileSync,
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import {dirname, join} from 'node:path';

import {defineConfig} from 'vite';
import dts from 'vite-plugin-dts';

function declarationFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory()
      ? declarationFiles(path)
      : path.endsWith('.d.ts')
        ? [path]
        : [];
  });
}

/**
 * Node16 resolution needs explicit extensions, so ESM declarations point at `.js` files
 * and each gets a `.d.cts` twin pointing at `.cjs` files.
 */
function node16Declarations(): void {
  const rootLicense = join(process.cwd(), '../../LICENSE.md');
  if (existsSync(rootLicense)) {
    copyFileSync(rootLicense, join(process.cwd(), 'LICENSE.md'));
  }

  for (const file of declarationFiles('dist')) {
    const source = readFileSync(file, 'utf8');
    const rewrite = (ext: string) =>
      source.replace(
        /(from\s+|import\()(['"])(\.{1,2}(?:\/[^'"]*)?)\2/g,
        (match: string, lead: string, quote: string, specifier: string) => {
          if (/\.(?:m|c)?js$/.test(specifier)) {
            return match;
          }
          const target = join(dirname(file), specifier);
          const path = existsSync(`${target}.d.ts`)
            ? specifier
            : `${specifier}/index`;
          return `${lead}${quote}${path}.${ext}${quote}`;
        },
      );
    writeFileSync(file, rewrite('js'));
    writeFileSync(file.replace(/\.d\.ts$/, '.d.cts'), rewrite('cjs'));
  }
}

/**
 * Vite library-mode config shared by every package: ESM + CJS entries with declarations for Node16 and bundlers.
 */
export function createLibConfig(
  entry: Record<string, string>,
  external: Array<string | RegExp>,
) {
  return defineConfig({
    build: {
      lib: {
        entry,
        formats: ['es', 'cjs'],
        fileName: (format, name) => `${name}.${format === 'es' ? 'js' : 'cjs'}`,
      },
      minify: false,
      sourcemap: true,
      rollupOptions: {external},
    },
    plugins: [
      dts({
        tsconfigPath: './tsconfig.build.json',
        afterBuild: node16Declarations,
      }),
    ],
  });
}
