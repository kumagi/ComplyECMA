/*---
description: jit closures/nameinc.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '5,';

function f() {
  var p = 0;

  function g() {
    for (var i = 0; i < 5; ++i) {
      p++;
    }
  }

  g();

  appendToActual(p);
}

f();


assertEq(actual, expected)

;__ce.end(undefined);
