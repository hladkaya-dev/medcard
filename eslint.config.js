import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'

// Layers from top to bottom. A layer may import only from the layers below it.
const layers = ['app', 'pages', 'features', 'entities', 'shared']

const layerRules = layers.map((layer, index) => {
  // app and shared have no slices, so they may import freely within themselves.
  const sliced = layer !== 'app' && layer !== 'shared'
  const forbidden = layers.slice(0, sliced ? index + 1 : index)

  return {
    files: [`src/${layer}/**/*.{ts,tsx}`],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            ...(forbidden.length
              ? [
                  {
                    group: forbidden.flatMap((name) => [`@/${name}`, `@/${name}/**`]),
                    message: `The ${layer} layer may import only from the layers below it. Use relative paths within a slice.`,
                  },
                ]
              : []),
            {
              group: ['@/pages/*/*', '@/features/*/*', '@/entities/*/*'],
              message: "Import from the slice's index.ts, not from its internal files.",
            },
            {
              group: ['../../*'],
              message: 'Relative paths must not leave the slice. Use @/ instead.',
            },
          ],
        },
      ],
    },
  }
})

export default defineConfig([
  globalIgnores(['dist']),
  js.configs.recommended,
  tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    files: ['scripts/**'],
    languageOptions: { globals: { console: 'readonly', process: 'readonly' } },
  },
  ...layerRules,
])
