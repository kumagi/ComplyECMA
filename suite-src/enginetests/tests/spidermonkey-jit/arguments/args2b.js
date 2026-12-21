/*---
description: jit arguments/args2b.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = 'g 0,g 1,g 2,g 3,g 4,';

function g(x) {
  appendToActual('g ' + x);
}

function f() {
  g.apply(this, arguments);
}

for (var i = 0; i < 5; ++i) {
  f(i);
}


assertEq(actual, expected)

;__ce.end(undefined);
