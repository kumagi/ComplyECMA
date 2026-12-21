/*---
description: jit basic/bug642254.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(i) {
  for (var n = 0; n < 0; n = i) { }
}
actual = f(.5);

;__ce.end(undefined);
