/*---
description: jit closures/flat-closure-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '0,1,2,3,4,';

function g(a) {
}

function f(y) {
  var q;
  q = function() { appendToActual(y); };
  q();
}

for (var i = 0; i < 5; ++i) {
  f(i);
 }


assertEq(actual, expected)

;__ce.end(undefined);
