/*---
description: jit closures/namedLambda.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// This just tests that named lambdas don't crash in the tracer.

var f = function ff() {
  var k = 0;
  var counter = function q() {
      return ++k;
  }
  return counter;
}

function g() {
  for (var i = 0; i < 10; ++i) {
    f();
  }
}

g();

;__ce.end(undefined);
