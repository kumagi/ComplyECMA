/*---
description: jit arguments/args9.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '10,20,';

function h() {
  var p;
  for (var i = 0; i < 5; ++i) {
    p = arguments;
  }
  appendToActual(p[0]);
  appendToActual(p[1]);
}

h(10, 20);


assertEq(actual, expected)

;__ce.end(undefined);
