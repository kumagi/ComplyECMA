/*---
description: jit closures/t025.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '2,5,';

function loop(f) {
  var p;
  for (var i = 0; i < 1000; ++i) {
    p = f();
  }
  return p;
}

function f(k) {
  function g() {
    return k;
  }

  k = 2;
  appendToActual(loop(g));
  k = 5;
  appendToActual(loop(g));
}

f();


assertEq(actual, expected)

;__ce.end(undefined);
