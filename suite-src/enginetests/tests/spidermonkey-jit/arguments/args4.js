/*---
description: jit arguments/args4.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '51,';

var g = 0;

function h(args) {
  g = args[1];
}

function f() {
  h(arguments);
}

for (var i = 0; i < 10000; ++i) {
  f(100, 51);
}

appendToActual(g);


assertEq(actual, expected)

;__ce.end(undefined);
