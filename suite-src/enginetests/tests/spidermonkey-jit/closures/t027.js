/*---
description: jit closures/t027.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '99,';

function looper(f) {
  for (var i = 0; i < 10; ++i) {
    for (var j = 0; j < 10; ++j) {
      f(10*i + j);
    }
  }
}

function tester() {
  var x = 1;
  looper(function(y) { x = y; });
  return x;
}

appendToActual(tester());


assertEq(actual, expected)

;__ce.end(undefined);
