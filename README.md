# bare-stow-transform-obfuscate

Obfuscate the modules of a stowed bundle. This is a [`bare-stow`](https://github.com/holepunchto/bare-stow) transform that runs the bundle through [`bare-bundle-obfuscate`](https://github.com/holepunchto/bare-bundle-obfuscate).

```
npm i bare-stow-transform-obfuscate
```

## Usage

Pass the transform to `stow()` (or `link()`), with its options under `obfuscate` in `transformOptions`:

```js
const stow = require('bare-stow')
const obfuscate = require('bare-stow-transform-obfuscate')

for await (const artifact of stow(entry, 'bare-sidecar', out, {
  transforms: [obfuscate],
  transformOptions: { obfuscate: { level: 'high' } }
})) {
  // ...
}
```

On the command line, `bare-stow` resolves `--transform obfuscate` to this package, and its options are given with `--transform-option`:

```console
bare-stow pack --target bare-sidecar --out out --transform obfuscate --transform-option obfuscate.level=high ./app.js
```

The options are those of [`bare-bundle-obfuscate`](https://github.com/holepunchto/bare-bundle-obfuscate), which also documents what obfuscation does and does not protect against.

## Note on compression

`bare-stow` compresses the bundle after transforms run, which minifies and mangles the obfuscated code. Control flow flattening, the string array, and property rewriting survive this, but the compressor folds constant comparisons and removes dead code, so the `deadCode` pass has little effect unless you pass `compress: false` to `stow()`.

## License

Apache-2.0
