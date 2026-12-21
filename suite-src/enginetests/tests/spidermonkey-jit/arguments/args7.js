/*---
description: jit arguments/args7.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '5,4,3,2,1,';

function f() {
  while (arguments.length > 0) {
    appendToActual(arguments[arguments.length-1]);
    arguments.length--;
  }
}

f(1, 2, 3, 4, 5);


assertEq(actual, expected)

;__ce.end(undefined);
