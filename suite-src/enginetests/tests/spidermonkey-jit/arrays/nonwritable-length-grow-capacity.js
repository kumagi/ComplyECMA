/*---
description: jit arrays/nonwritable-length-grow-capacity.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var arr = Object.defineProperty([], "length", { writable: false, value: 12 });
arr[11] = true;

;__ce.end(undefined);
