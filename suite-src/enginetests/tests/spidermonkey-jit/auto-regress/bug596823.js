/*---
description: jit auto-regress/bug596823.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-a409054e1395-linux
// Flags: -j
//
for (a = 0; a < 9; a++) {
  "".charAt(3 / 0)
}

;__ce.end(undefined);
