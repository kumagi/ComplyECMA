/*---
description: jit basic/bug797496.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error: TypeError
var set = new Set(['a']);
var n = 5;
for (let v of set) {
    if (n === 0)
        break;
    let g = set(new Set(0xffffffff, n), 1);
}
