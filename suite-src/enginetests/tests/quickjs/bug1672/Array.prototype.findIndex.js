/*---
description: qjs bug1672/Array.prototype.findIndex.js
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
Array.prototype.findIndex.call({length: 2**32-1}, () => false)

;__ce.end(undefined);
