/*---
description: jit collections/WeakSet-constructor.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var list = [Number, Function];

var ws = new WeakSet(list);
assertEq(ws.has(Number), true);
assertEq(ws.has(Function), true);

ws = new WeakSet(new Set(list));
assertEq(ws.has(Number), true);
assertEq(ws.has(Function), true);

;__ce.end(undefined);
