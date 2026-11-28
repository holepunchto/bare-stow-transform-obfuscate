import { type Transform, type TransformContext, type TransformOptions } from 'bare-stow'
import { type ObfuscateOptions } from 'bare-bundle-obfuscate'

type ObfuscateContext = TransformContext<ObfuscateOptions>

interface ObfuscateTransform extends Transform<ObfuscateOptions> {
  name: 'obfuscate'
  /**
   * Normalize the options given for the transform, coercing the strings passed on the command line
   * into the types the obfuscator expects.
   */
  options(given: TransformOptions): ObfuscateOptions
}

/**
 * A [`bare-stow`](https://github.com/holepunchto/bare-stow) transform that obfuscates the modules of
 * the bundle with [`bare-bundle-obfuscate`](https://github.com/holepunchto/bare-bundle-obfuscate).
 * Pass it to `stow()` or `link()` as one of their `transforms`, with options under its name in
 * `transformOptions`.
 */
declare const transform: ObfuscateTransform

declare namespace transform {
  export { type ObfuscateContext, type ObfuscateTransform }
}

export = transform
