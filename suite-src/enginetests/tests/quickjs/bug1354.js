/*---
description: qjs bug1354.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
/*---
negative:
  phase: runtime
  type: SyntaxError
---*/
new RegExp("[", "v") // run under ASAN

;__ce.end(undefined);
