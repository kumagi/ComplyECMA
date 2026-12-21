/*---
description: jit closures/t003.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '54,54,54,';

function k(a, b, f_arg, c) { 
  for (var i = 0; i < 5; ++i) {
    f_arg(i + a);
  }
}

function t(a, b) {
  var x = 1;
  k(50, 100, function (i) { x = i; }, 200);
  appendToActual(x);
}

t(1);
t(2, 3);
t(4, 5, 6);


assertEq(actual, expected)

;__ce.end(undefined);
