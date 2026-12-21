/*---
description: jit basic/bug706808.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

Object.defineProperty(Object.prototype, "a", {});
function t2(b) { this.a = b; }
var x = new t2(3);
assertEq(x.a, undefined);

;__ce.end(undefined);
