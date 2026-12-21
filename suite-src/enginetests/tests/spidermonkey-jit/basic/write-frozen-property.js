/*---
description: jit basic/write-frozen-property.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

function foo(x) {
  x.a = 10;
  assertEq(x.a, 0);
}
x = {a:0,b:1};
Object.freeze(x);
foo(x);

;__ce.end(undefined);
