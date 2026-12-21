/*---
description: jit arrays/length-set-after-has-sparse.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var arr = [];
Object.defineProperty(arr, 4, {
  configurable: true,
  enumerable: false,
  writable: false,
  value: undefined
});
for (var y = 0; y < 2; y++)
  arr.length = 0;

;__ce.end(undefined);
