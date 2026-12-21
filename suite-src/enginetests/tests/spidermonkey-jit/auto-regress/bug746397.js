/*---
description: jit auto-regress/bug746397.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: ReferenceError
---*/
// |jit-test| error:ReferenceError

// Binary: cache/js-dbg-64-67bf9a4a1f77-linux
// Flags: --ion-eager
//

(function () {
  var a = ['x', 'y'];
  obj.watch(a[+("0")], counter);
})();
