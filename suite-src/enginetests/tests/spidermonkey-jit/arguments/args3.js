/*---
description: jit arguments/args3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '51,';

var g = 0;

function add(a, b) {
  g = a + b;
}

function f() {
  g = arguments[1];
}

for (var i = 0; i < 10000; ++i) {
  f(100, 51);
}
appendToActual(g);


assertEq(actual, expected)

;__ce.end(undefined);
