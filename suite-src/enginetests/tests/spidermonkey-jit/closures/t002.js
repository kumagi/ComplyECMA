/*---
description: jit closures/t002.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '54,54,54,';

function k(a, f_arg, b, c) { 
  for (var i = 0; i < 5; ++i) {
    f_arg(i + a);
  }
}

function t() {
  var x = 1;
  k(50, function (i) { x = i; }, 100, 200);
  appendToActual(x);
}

t();
t();
t();


assertEq(actual, expected)

;__ce.end(undefined);
