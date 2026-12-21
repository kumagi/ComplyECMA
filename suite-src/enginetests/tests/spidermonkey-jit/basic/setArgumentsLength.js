/*---
description: jit basic/setArgumentsLength.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var count = 0;

function f() {
  arguments.length--;
  for (var i = 0; i < arguments.length; ++i) {
    ++count;
  }
}

f(1, 2);
f(1, 2);
f(2, 2);

assertEq(count, 3);

;__ce.end(undefined);
