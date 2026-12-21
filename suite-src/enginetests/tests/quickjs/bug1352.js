/*---
description: qjs bug1352.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
// run under ASAN
let key = Symbol("fortytwo")
let wm = new WeakMap()
let fr = new FinalizationRegistry(() => {})
fr.register(key, 42)
wm.set(key, fr)
fr = null
key = null

;__ce.end(undefined);
