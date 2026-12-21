/*---
description: jit arrays/reverse-nonarray-nonwritable-element.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
// Array.prototype.reverse does a strict assignment to this.length even if the
// caller is nonstrict. Bug 886087.

load(libdir + "asserts.js");

// obj[1] is read-only
var obj = {0: "zero", length: 2, reverse: [].reverse};
Object.defineProperty(obj, "1", {configurable: true, value: "one", writable: false});
assertThrowsInstanceOf(() => obj.reverse(), TypeError);

// obj[1] has only a getter
Object.defineProperty(obj, "1", {configurable: true, get: () => "one"});
assertThrowsInstanceOf(() => obj.reverse(), TypeError);

;__ce.end(undefined);
