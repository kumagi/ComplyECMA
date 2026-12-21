/*---
description: jit basic/bug635417.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
assertEq(/^@(A*)x(B)*/.test("@xB"), true);


;__ce.end(undefined);
