/*---
description: jit closures/lambdafc.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '99,';

function g(p) {
  appendToActual(p());
}

function d(k) {
  return function() { return k; }
}

function f(k) {
  var p;
  
  for (var i = 0; i < 1000; ++i) {
    p = d(k);
  }

  g(p);
}

f(99);


assertEq(actual, expected)

;__ce.end(undefined);
