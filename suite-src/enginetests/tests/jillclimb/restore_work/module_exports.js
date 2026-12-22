/*---
description: jillclimb restore_work::module_exports
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const value = 42; checkEval(globalThis.answer = value, "42");

;__ce.end(undefined);
