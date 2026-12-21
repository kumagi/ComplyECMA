/*---
description: jit basic/testGlobalAsProto.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var b = Object.create(this);
for (var i = 0; i < 9; i++)
    assertEq(b.i, i);

;__ce.end(undefined);
