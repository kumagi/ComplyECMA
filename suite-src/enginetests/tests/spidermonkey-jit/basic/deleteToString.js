/*---
description: jit basic/deleteToString.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

/* Inheritance of shadowed function properties from Object.prototype. */

delete Function.prototype.toString;
assertEq(Function.prototype.toString, Object.prototype.toString);

;__ce.end(undefined);
