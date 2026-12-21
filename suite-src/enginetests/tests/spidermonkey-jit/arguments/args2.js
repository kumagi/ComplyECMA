/*---
description: jit arguments/args2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '151,';

var g = 0;

function add(a, b) {
  g = a + b;
}

function f() {
  add.apply(this, arguments);
}

for (var i = 0; i < 5; ++i) {
  f(100, 51);
}
appendToActual(g);


assertEq(actual, expected)

;__ce.end(undefined);
