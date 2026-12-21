/*---
description: jit arrow-functions/this-4.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// 'this' in a toplevel arrow is the global object.

var f = () => this;
assertEq(f(), this);
assertEq({f: f}.f(), this);

;__ce.end(undefined);
