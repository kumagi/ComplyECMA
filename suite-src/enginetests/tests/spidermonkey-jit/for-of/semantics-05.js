/*---
description: jit for-of/semantics-05.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-lib-iteration.js, sm-shell.js]
flags: [noStrict]
---*/
// Deleting String.prototype.iterator makes for-of stop working on strings.

load(libdir + "asserts.js");
load(libdir + "iteration.js");

delete String.prototype[Symbol.iterator];
assertThrowsInstanceOf(function () { for (var v of "abc") ; }, TypeError);
assertThrowsInstanceOf(function () { for (var v of new String("abc")) ; }, TypeError);

;__ce.end(undefined);
