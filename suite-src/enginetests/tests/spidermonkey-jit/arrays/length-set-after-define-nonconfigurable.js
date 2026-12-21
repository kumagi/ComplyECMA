/*---
description: jit arrays/length-set-after-define-nonconfigurable.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var arr = [1];
Object.defineProperty(arr, 1, { value: undefined, configurable: false });

// no particular reason for 9 -- just enough to trigger property-cache code,
// maybe start JITting a little
for (var y = 0; y < 9; y++)
  arr.length = 1;

;__ce.end(undefined);
