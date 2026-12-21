/*---
description: jit basic/testBug628564.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
x = 0
for (a = 0; a < 13; ++a) {
  if (a == 7) {
    if (!x) {
      __defineSetter__("x", Object.defineProperties)
    }
  }
}

;__ce.end(undefined);
