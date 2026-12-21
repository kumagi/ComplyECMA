/*---
description: qjs bug1732.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
const f = (function* () {}).constructor("aa").bind()
assert(Object.prototype.toString.call(f) === "[object GeneratorFunction]", true);
;__ce.end(undefined);
