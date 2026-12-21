/*---
description: jit closures/t026.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '101,nocrash,';

function looper(f) {
  for (var i = 0; i < 10; ++i) {
    for (var j = 0; j < 10; ++j) {
      f();
    }
  }
}

function tester() {
  var x = 1;
  looper(function() { ++x; });
  return x;
}

appendToActual(tester());
appendToActual("nocrash");


assertEq(actual, expected)

;__ce.end(undefined);
