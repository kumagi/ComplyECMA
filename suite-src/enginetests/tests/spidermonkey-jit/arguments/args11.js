/*---
description: jit arguments/args11.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = 'true,true,true,true,true,';

function h() {
  var a = arguments;
  for (var i = 0; i < 5; ++i) {
    appendToActual(a == arguments);
  }
}

h();


assertEq(actual, expected)

;__ce.end(undefined);
