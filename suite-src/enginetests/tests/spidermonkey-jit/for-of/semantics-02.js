/*---
description: jit for-of/semantics-02.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-lib-iteration.js, sm-shell.js]
flags: [noStrict]
---*/
// Replacing Array.prototype.iterator with something non-callable makes for-of throw.

load(libdir + "asserts.js");
load(libdir + "iteration.js");

function test(v) {
    Array.prototype[Symbol.iterator] = v;
    assertThrowsInstanceOf(function () { for (var x of []) ; }, TypeError);
}
test(undefined);
test(null);
test({});

;__ce.end(undefined);
