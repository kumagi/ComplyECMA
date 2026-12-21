/*---
description: jit basic/testDoubleZeroInSwitch2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var arr = new Float32Array(1);
arr[0] = 15;
var a = arr[0];
assertEq(a, 15);
switch (a) {
  case 15: break;
  default: throw "FAIL";
}


;__ce.end(undefined);
