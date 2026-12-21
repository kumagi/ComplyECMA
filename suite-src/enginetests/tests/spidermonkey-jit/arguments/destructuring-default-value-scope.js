/*---
description: jit arguments/destructuring-default-value-scope.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var a = 10;
function f1(a,
            [b=(assertEq(a, 1), a=2, 42)],
            {c:c=(assertEq(a, 2), a=3, 43)}) {
  assertEq(a, 3);
  assertEq(b, 42);
  assertEq(c, 43);
}
f1(1, [], {});
assertEq(a, 10);

;__ce.end(undefined);
