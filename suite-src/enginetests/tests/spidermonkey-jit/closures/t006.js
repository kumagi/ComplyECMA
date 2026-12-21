/*---
description: jit closures/t006.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '2,';

function k(f_arg) { 
  (function() {
    for (var i = 0; i < 10; ++i) {
      f_arg();
    }
  })();
}

function t() {
  var x = 1;
  k(function () { x = 2; });
  appendToActual(x);
}

t();



assertEq(actual, expected)

;__ce.end(undefined);
