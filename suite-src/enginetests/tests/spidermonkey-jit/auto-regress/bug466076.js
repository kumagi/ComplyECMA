/*---
description: jit auto-regress/bug466076.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-2fa341c1330b-linux
// Flags: -j
//
for (let j = 0; j < 2; ++j) {
  if (j) {
    (function() {})();
  }
}

;__ce.end(undefined);
