/*---
description: jit collections/WeakSet-add-returns-this.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var ws = new WeakSet();
var bar = {};
assertEq(ws.add(bar), ws);
var foo = {};
var a = ws.add(foo);
assertEq(a, ws);
assertEq(a.has(bar), true);
assertEq(a.has(foo), true);
assertEq(WeakSet.prototype.add.call(ws, {}), ws);

;__ce.end(undefined);
