/*---
description: jit auto-regress/bug771027.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error:TypeError

// Binary: cache/js-dbg-32-b6aa44d8f11f-linux
// Flags:
//

Array.prototype.iterator = (function() { { while(0) function Uint8ClampedArray() {  } } });
var s = new Set(["testing", "testing", 123]);
assertEq(s.size(), 2);
