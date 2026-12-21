/*---
description: jit basic/letTDZDelete.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function assertThrowsReferenceError(f) {
  var e = null;
  try {
    f();
  } catch (ex) {
    e = ex;
  }
  assertEq(e instanceof ReferenceError, true);
}

assertThrowsReferenceError(function () { delete x; let x; });
assertThrowsReferenceError(function () { delete x; const x = undefined; });

;__ce.end(undefined);
