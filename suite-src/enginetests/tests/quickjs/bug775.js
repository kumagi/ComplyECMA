/*---
description: qjs bug775.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
/*---
negative:
  phase: runtime
  type: RangeError
---*/
function f() { f() } // was problematic under ASan
f()

;__ce.end(undefined);
