/*---
description: jit arguments/testDelArg1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(x,y,z) {
  z = 9;
  delete arguments[2];
  assertEq(arguments[2], undefined);
  o = arguments;
  assertEq(o[2], undefined);
  assertEq(o[2] == undefined, true);
}

for (var i = 0; i < 10; ++i) {
    print(i);
    f(1,2,3)
}

;__ce.end(undefined);
