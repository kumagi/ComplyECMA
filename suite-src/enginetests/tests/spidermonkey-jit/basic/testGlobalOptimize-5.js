/*---
description: jit basic/testGlobalOptimize-5.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var test;
function f() {
  {
    let a = 5;
    with ({a: 2}) {
      test = (function () { return a;} )();
    }
  }
}
f();
assertEq(test, 2);

;__ce.end(undefined);
