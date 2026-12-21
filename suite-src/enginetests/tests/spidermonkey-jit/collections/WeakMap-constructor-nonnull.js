/*---
description: jit collections/WeakMap-constructor-nonnull.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
// WeakMap constructor should throw when key is nonnull.

load(libdir + "asserts.js");

var v1 = 42;

var primitive = 10;
assertThrowsInstanceOf(() => new WeakMap([[primitive, v1]]), TypeError);

var empty_array = [];
assertThrowsInstanceOf(() => new WeakMap([empty_array]), TypeError);

;__ce.end(undefined);
