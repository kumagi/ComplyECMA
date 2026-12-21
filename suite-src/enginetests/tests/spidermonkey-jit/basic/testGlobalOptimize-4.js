/*---
description: jit basic/testGlobalOptimize-4.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var test;
{
  with ({a: 2}) {
      test = (function () { return a; })();
  }
  let a = 5;
}
assertEq(test, 2);

;__ce.end(undefined);
