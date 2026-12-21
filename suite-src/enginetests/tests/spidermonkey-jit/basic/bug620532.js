/*---
description: jit basic/bug620532.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (var i = 0; i < 20; i++) {
    m = Math.min(0xffffffff, 0);
}
assertEq(m == 0, true);

var buffer = new ArrayBuffer(4);
var int32View = new Int32Array(buffer);
var uint32View = new Uint32Array(buffer);
int32View[0] = -1;
var m;
for (var i = 0; i < 20; i++) {
    m = Math.min(uint32View[0], 0); // uint32View[0] == 0xffffffff
}
assertEq(m == 0, true);


;__ce.end(undefined);
