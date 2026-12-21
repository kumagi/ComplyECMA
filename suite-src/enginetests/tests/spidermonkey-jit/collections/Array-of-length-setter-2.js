/*---
description: jit collections/Array-of-length-setter-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
// Array.of does a strict assignment to the new object's .length.
// The assignment is strict even if the code we're calling from is not strict.

load(libdir + "asserts.js");

function Empty() {}
Empty.of = Array.of;
Object.defineProperty(Empty.prototype, "length", {get: () => 0});

var nothing = new Empty;
nothing.length = 2;  // no exception; this is not a strict mode assignment

assertThrowsInstanceOf(() => Empty.of(), TypeError);

;__ce.end(undefined);
