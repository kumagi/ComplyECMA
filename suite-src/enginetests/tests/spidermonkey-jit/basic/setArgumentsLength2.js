/*---
description: jit basic/setArgumentsLength2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// don't crash

var q;

function f() {
  while (arguments.length > 0) {
    q = arguments[arguments.length-1];
    arguments.length--;
  }
}

f(1, 2, 3, 4, 5);

;__ce.end(undefined);
