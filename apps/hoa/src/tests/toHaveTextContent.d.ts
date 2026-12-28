import "vitest"

// The story tests' @vitest/browser types toHaveTextContent for its own version, which takes no pattern, and those types
// reach every test through vitest/config. The unit tests run jest-dom's (setup.ts), which takes one.
declare module "vitest" {
  interface Assertion<R, T> {
    toHaveTextContent(text?: string | number | RegExp, options?: { normalizeWhitespace: boolean }): R
  }
}
