/*---
description: jit generators/next-on-finished.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function*g(){ };
o = g();
o.next();
result = o.next();
assertEq(result.done, true);
assertEq(o.value, undefined);

;__ce.end(undefined);
