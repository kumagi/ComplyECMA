/*---
description: qjs bug633/0.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
/*---
flags: [qjs:no-detect-module]
negative:
  phase: parse
  type: SyntaxError
---*/
const undefined = 42 // SyntaxError at global scope

;__ce.end(undefined);
