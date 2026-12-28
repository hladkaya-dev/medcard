import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'

// Слои сверху вниз. Слой может брать код только из слоёв ниже себя.
const layers = ['app', 'pages', 'features', 'entities', 'shared']

const layerRules = layers.map((layer, index) => {
  // shared и app не делятся на независимые части, поэтому внутри себя импортируют свободно.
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
                    message: `Слой ${layer} импортирует только из слоёв ниже. Внутри своей части используйте относительный путь.`,
                  },
                ]
              : []),
            {
              group: ['@/pages/*/*', '@/features/*/*', '@/entities/*/*'],
              message: 'Импортируйте только из index.ts этой части, а не из её внутренних файлов.',
            },
            {
              group: ['../../*'],
              message: 'Относительный путь не должен выходить за пределы своей части. Используйте @/.',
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
  ...layerRules,
])
