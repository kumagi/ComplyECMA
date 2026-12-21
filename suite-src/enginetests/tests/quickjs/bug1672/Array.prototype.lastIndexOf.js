/*---
description: qjs bug1672/Array.prototype.lastIndexOf.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
/*---
flags: [qjs:set-interrupt-handler]
negative:
  phase: runtime
  type: InternalError
---*/
Array.prototype.lastIndexOf.call({length: 2**32-1}, 42)

;__ce.end(undefined);
