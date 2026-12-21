/*---
description: jit arguments/argsx-4.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '[object Arguments] undefined undefined,[object Arguments] undefined undefined,';

function f() {
  g(arguments);
}

function g(a, b, c) {
  h(arguments);
  a = 1;
  b = 2;
  c = 3;
  h(arguments);
}

function h(a, b, c) {
  appendToActual(a + ' ' + b + ' ' + c);
}

f(4, 5, 6);


assertEq(actual, expected)

;__ce.end(undefined);
