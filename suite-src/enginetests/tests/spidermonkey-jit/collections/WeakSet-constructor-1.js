/*---
description: jit collections/WeakSet-constructor-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
// The WeakSet constructor creates an empty WeakSet by default.

load(libdir + "asserts.js");

new WeakSet();
new WeakSet(undefined);
new WeakSet(null);

assertThrowsInstanceOf(() => WeakSet(), TypeError);
assertThrowsInstanceOf(() => WeakSet(undefined), TypeError);
assertThrowsInstanceOf(() => WeakSet(null), TypeError);

;__ce.end(undefined);
