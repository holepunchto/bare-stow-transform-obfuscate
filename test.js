const test = require('brittle')
const Bundle = require('bare-bundle')
const compile = require('bare-bundle-compile')
const obfuscate = require('.')

function run(bundle) {
  return eval(compile(bundle)).exports
}

function source(bundle, url) {
  return bundle.read(url).toString()
}

function apply(bundle, given = {}) {
  return obfuscate.transform(bundle, { transformOptions: obfuscate.options(given) })
}

test('obfuscates modules and preserves exports', (t) => {
  const bundle = new Bundle()
    .write(
      '/main.js',
      `
      const dep = require('./dep')
      module.exports = dep.greet('world') + ':a-distinctive-marker'
      `,
      { main: true, imports: { './dep': '/dep.js' } }
    )
    .write('/dep.js', `exports.greet = (name) => 'hello ' + name`)

  const out = apply(bundle, { level: 'high' })

  t.is(run(out), 'hello world:a-distinctive-marker')
  t.absent(
    source(out, '/main.js').includes('a-distinctive-marker'),
    'the string literal no longer appears verbatim'
  )
})

test('default options obfuscate at the medium level', (t) => {
  const bundle = new Bundle().write('/main.js', `module.exports = 'a-distinctive-marker'`, {
    main: true
  })

  const out = apply(bundle)

  t.is(run(out), 'a-distinctive-marker')
  t.absent(source(out, '/main.js').includes('a-distinctive-marker'))
})

test('options coerces the strings passed on the command line', (t) => {
  t.alike(obfuscate.options({}), {})

  t.alike(obfuscate.options({ level: 'high', seed: '7', deadCode: 'true', strings: 'false' }), {
    level: 'high',
    seed: 7,
    deadCode: true,
    strings: false
  })

  // Programmatic options of the right type pass through unchanged.
  t.alike(obfuscate.options({ seed: 7, strings: false }), { seed: 7, strings: false })
})

test('options rejects an unknown option', (t) => {
  t.exception(() => obfuscate.options({ levl: 'high' }), /Unknown option 'levl'/)
})

test('a string seed obfuscates the same as the equivalent number', (t) => {
  const bundle = new Bundle().write('/main.js', `module.exports = 'tag'`, { main: true })

  t.is(
    source(apply(bundle, { seed: '3' }), '/main.js'),
    source(apply(bundle, { seed: 3 }), '/main.js')
  )
})
