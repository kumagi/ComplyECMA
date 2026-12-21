/*---
description: jit auto-regress/bug579348.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-2d09181ec4cd-linux
// Flags: -j
//
for(a in[0,0,0]) {
  ([])[-1]
}

;__ce.end(undefined);
