/*---
description: jit arguments/args-vargc.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '1 2,1 2,1 2,1 2,1 2,1 2,1 2,1 2,1 undefined,1 undefined,1 undefined,1 undefined,1 undefined,1 undefined,1 undefined,1 undefined,';

function g(a, b) {
  appendToActual(a + ' ' + b);
}

function f() {
  for (var i = 0; i < 8; ++i) {
    g.apply(this, arguments);
  }
}

f(1, 2);
f(1);


assertEq(actual, expected)

;__ce.end(undefined);
