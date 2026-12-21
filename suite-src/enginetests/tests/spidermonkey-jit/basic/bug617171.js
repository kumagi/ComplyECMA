/*---
description: jit basic/bug617171.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var a = 6;
Object.defineProperty(this, "a", {writable: false});
a = 7;
assertEq(a, 6);

;__ce.end(undefined);
