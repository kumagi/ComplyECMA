/*---
description: jit basic/testGlobalOptimize-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var test;
{
  let a = 5;
    with ({a: 2}) {
      test = (function () { return a; })();
    }
}
assertEq(test, 2);

;__ce.end(undefined);
