/*---
description: jit auto-regress/bug693144.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-b4da2d439cbc-linux
// Flags: -m -n -a
//

function f() {
  var oa = [];
  for (var i = 0; i < 8; ++i) {
    var o = {};
    oa[(new Int32Array(ArrayBuffer.prototype).length)] = o;
  }
}
f();

;__ce.end(undefined);
