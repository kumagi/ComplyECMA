/*---
description: jit auto-regress/bug689892.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-7f4867717226-linux
// Flags: -m -n -a
//

function foo2(x, n) {
  var i = 0;
  while (--n >= 0) {
    x[i++] = 0;
  }
}
foo2([1,0Xae ,3,4,5],('0123456'));

;__ce.end(undefined);
