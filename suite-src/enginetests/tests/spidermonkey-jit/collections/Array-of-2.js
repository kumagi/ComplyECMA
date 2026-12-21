/*---
description: jit collections/Array-of-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
// Array.of basics

load(libdir + "asserts.js");

var a = Array.of();
assertEq(a.length, 0);

a = Array.of(undefined, null, 3.14, []);
assertDeepEq(a, [undefined, null, 3.14, []]);

a = [];
for (var i = 0; i < 1000; i++)
    a[i] = i;
assertDeepEq(Array.of.apply({}, a), a);

;__ce.end(undefined);
