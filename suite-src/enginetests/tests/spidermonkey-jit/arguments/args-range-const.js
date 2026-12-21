/*---
description: jit arguments/args-range-const.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = 'undefined,undefined,undefined,undefined,undefined,';

function h() {
  for (var i = 0; i < 5; ++i) {
    var a = arguments;
    appendToActual(a[100]);
  }
}

h();


assertEq(actual, expected)

;__ce.end(undefined);
