/*---
description: qjs bug1730.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
assert(Reflect.set({ set x(v) {} }, "x", 1, null), true);
assert(Reflect.set({}, "x", 1, undefined), false);
assert(Reflect.set({}, "x", 1, null), false);
;__ce.end(undefined);
