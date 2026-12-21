/*---
description: jit auto-regress/bug666599.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error:TypeError

// Binary: cache/js-dbg-32-0428dbdf3d58-linux
// Flags:
//
o1 = new Float32Array().buffer
o2 = ArrayBuffer.prototype
o3 = new Uint32Array().buffer
for (i = 0; i < 2; i++) {
    for (var x in o2) {
        o3.__defineGetter__("", function() {})
    }
    o2.__defineGetter__("", function() {})
    o1[
    x]
    o1.__proto__ = o3
}
