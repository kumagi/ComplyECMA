/*---
description: jit closures/lambda-light-returned.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '1,';

function createCounter() {
  var i = 0;

  var counter = function() {
    return ++i;
  }

  return counter;
}

function f() {
  var counter;
  for (var i = 0; i < 100; ++i) {
    counter = createCounter();
  }
  appendToActual(counter());
}

f();


assertEq(actual, expected)

;__ce.end(undefined);
