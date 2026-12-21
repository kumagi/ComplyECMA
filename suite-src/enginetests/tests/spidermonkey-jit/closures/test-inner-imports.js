/*---
description: jit closures/test-inner-imports.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '0,0,2,2,4,4,6,6,8,8,';

function g(b) {
  for (var i = 0; i < 10; ++i) {
  }
}

function f(xa_arg) {
  var xa = xa_arg;
  for (var i = 0; i < 5; ++i) {
    var j = i + xa[i];
    appendToActual(j);
    g();
    appendToActual(j);
  }
}

f([ 0, 1, 2, 3, 4 ]);


assertEq(actual, expected)

;__ce.end(undefined);
