/*---
description: jit closures/flat-closure-8.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = 'nocrash,';

function b(a) {
}

function f(y) {
  function q() { b(y); };
  q();
}

for (var i = 0; i < 1000; ++i) {
  f(i);
 }

appendToActual('nocrash')


assertEq(actual, expected)

;__ce.end(undefined);
