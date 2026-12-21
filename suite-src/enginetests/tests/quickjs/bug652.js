/*---
description: qjs bug652.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
const ref = new WeakRef({})
const val = ref.deref() // should not throw
assert(val, undefined)

;__ce.end(undefined);
