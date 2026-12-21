/*---
description: jit modules/unbound-export.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [module]
negative:
  phase: parse
  type: SyntaxError
---*/
// |jit-test| module; error: SyntaxError: local binding for export 'b' not found
export { b };
