/*---
description: jit basic/bug-1133377.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var buffer = new ArrayBuffer(100);

view = new DataView(buffer, undefined, undefined);
assertEq(view.buffer, buffer);
assertEq(view.byteOffset, 0);
assertEq(view.byteLength, 100);

view = new DataView(buffer, 20, undefined);
assertEq(view.buffer, buffer);
assertEq(view.byteOffset, 20);
assertEq(view.byteLength, 80);

;__ce.end(undefined);
