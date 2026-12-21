/*---
description: jit basic/bug787848.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error: TypeError
try {
    i
}
catch (x if (function() {})()) {}
catch (d) {
    this.z.z
}
