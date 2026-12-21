/*---
description: jit basic/bug794286.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error: TypeError
for (var i = 0; i < 1; i++) {
    let y
    if (undefined) continue
    undefined.e
}
