/*---
description: jit collections/Array-of-nonconfigurable-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
// Array.of does not overwrite non-configurable properties.

load(libdir + "asserts.js");

var obj;
function C() {
    obj = this;
    Object.defineProperty(this, 0, {value: "v", configurable: false});
}
try { Array.of.call(C, 1); } catch (e) {}
assertDeepEq(Object.getOwnPropertyDescriptor(obj, 0), {
    value: "v",
    writable: false,
    enumerable: false,
    configurable: false
});

;__ce.end(undefined);
