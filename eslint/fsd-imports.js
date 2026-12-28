import path from 'node:path'

// Layers from top to bottom. A layer may import only from the layers below it.
const LAYERS = ['app', 'pages', 'features', 'entities', 'shared']

// app and shared have no slices, so they may import freely within themselves.
const SLICED_LAYERS = new Set(['pages', 'features', 'entities'])

/** Splits an absolute path into its place in src, or returns null if it is not in a layer. */
function locate(srcDir, file) {
  const [layer, slice, ...rest] = path.relative(srcDir, file).split(path.sep)
  if (!LAYERS.includes(layer)) return null
  return {
    layer,
    slice: SLICED_LAYERS.has(layer) ? slice : undefined,
    internal: SLICED_LAYERS.has(layer) && rest.length > 0,
  }
}

/** Finds the problem with an import, or returns null if it is allowed. */
function findProblem(from, to, isAlias) {
  const sameLayer = from.layer === to.layer
  if (LAYERS.indexOf(to.layer) < LAYERS.indexOf(from.layer)) return 'upperLayer'
  if (sameLayer && from.slice !== to.slice) return 'otherSlice'
  if (sameLayer) return isAlias && from.slice ? 'aliasInSlice' : null
  if (!isAlias) return 'relativeOutside'
  return to.internal ? 'internalFile' : null
}

/** Checks static and dynamic imports, re-exports and import types against the FSD layers. */
export const fsdImports = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      upperLayer: 'The {{from}} layer must not import from {{to}}: only from the layers below it.',
      otherSlice: 'Slices of the {{from}} layer must not import each other.',
      aliasInSlice: 'Use relative paths within a slice.',
      relativeOutside: 'Relative paths must not leave the slice or layer. Use @/ instead.',
      internalFile: "Import from the slice's index.ts, not from its internal files.",
    },
  },
  create(context) {
    const srcDir = path.join(context.cwd, 'src')
    const from = locate(srcDir, context.filename)
    if (!from) return {}

    function check(node) {
      const specifier =
        node?.type === 'TemplateLiteral' && node.quasis.length === 1
          ? node.quasis[0].value.cooked
          : node?.value
      if (typeof specifier !== 'string') return

      const isAlias = specifier.startsWith('@/')
      if (!isAlias && !specifier.startsWith('.')) return

      const target = isAlias
        ? path.join(srcDir, specifier.slice(2))
        : path.resolve(path.dirname(context.filename), specifier)
      const to = locate(srcDir, target)
      if (!to) return

      const messageId = findProblem(from, to, isAlias)
      if (messageId) {
        context.report({ node, messageId, data: { from: from.layer, to: to.layer } })
      }
    }

    return {
      ImportDeclaration: (node) => check(node.source),
      ExportNamedDeclaration: (node) => check(node.source),
      ExportAllDeclaration: (node) => check(node.source),
      ImportExpression: (node) => check(node.source),
      TSImportType: (node) => check(node.source),
    }
  },
}
