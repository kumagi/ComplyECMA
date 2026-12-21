/*---
description: jit closures/t032.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '4,';

function k(f_arg) { 
  for (var i = 0; i < 5; ++i) {
    f_arg(i);
  }
}

function t() {
  var x = 1;

  function u() {
    k(function (i) { x = i; });
    appendToActual(x);
  }

  u();
}

t();


assertEq(actual, expected)

;__ce.end(undefined);
