/*---
description: jit closures/name2b.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '0,1,2,3,4,';

function loop(f) {
  var p;
  for (var i = 0; i < 10; ++i) {
    p = f(1, 2, 3);
  }
  return p;
}

function f(j, k) {
  var g = function(a, b, c) { return k; }

  for (k = 0; k < 5; ++k) {
    appendToActual(loop(g));
  }
}

f(1);


assertEq(actual, expected)

;__ce.end(undefined);
