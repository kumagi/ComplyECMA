/*---
description: jit basic/testTypedArraySetConversion.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var n = 16;
var a = new Int32Array(n);
for (var i = 0; i < n; ++i) {
    a[i] = i;
}
var b = new Int32Array(n);
for (var i = 0; i < n; ++i) {
    b[i] = i * 2;
}

a.set(b, 0.99);

for (var i = 0; i < n; ++i) {
    assertEq(a[i], b[i]);
}

;__ce.end(undefined);
