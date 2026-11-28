const obfuscate = require('bare-bundle-obfuscate')

const flags = [
  'strings',
  'properties',
  'rename',
  'controlFlow',
  'deadCode',
  'whitespace',
  'comments'
]

const known = new Set(['level', 'seed', ...flags])

module.exports = {
  name: 'obfuscate',

  options(given) {
    for (const key of Object.keys(given)) {
      if (!known.has(key)) throw new Error(`Unknown option '${key}' for transform 'obfuscate'`)
    }

    const opts = { ...given }

    if ('seed' in opts) opts.seed = Number(opts.seed)

    for (const flag of flags) {
      if (flag in opts) opts[flag] = opts[flag] === true || opts[flag] === 'true'
    }

    return opts
  },

  transform(bundle, context) {
    return obfuscate(bundle, context.transformOptions)
  }
}
