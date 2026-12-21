/*---
description: jit auto-regress/bug688968.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-fecae145d884-linux
// Flags: -m -n -a
//

function foo(x) {
  x === x--;
}
foo(1.2);

;__ce.end(undefined);
