/*---
description: jit auto-regress/bug691595.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: ReferenceError
---*/
// |jit-test| error:ReferenceError

// Binary: cache/js-dbg-64-acf3c1fb7c94-linux
// Flags: --ion-eager
//

function k(f_arg) {
  for (var i = 0; i < 10; ++i) {
    f_arg(  ) ;
  }
}
function t() {
  k(function (i) { actual ^ this | this; });
}
var ans = 0;
for (var j = 0; j < 10; ++j) {
  for (var i = 0; i < 10; ++i) {
    ans += t();
  }
}
