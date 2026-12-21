/*---
description: jit closures/name4.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = 'undefined,';

function loop(f) {
  var p;
  for (var i = 0; i < 10; ++i) {
    p = f();
  }
  return p;
}

function make(k, j) {
  var g = function() { return k; }
  k = j;
  return g;
}

var f = make();
appendToActual(loop(f));


assertEq(actual, expected)

;__ce.end(undefined);
