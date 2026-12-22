/*---
description: jillclimb bytecode::cache_validation::cancel_during_scratch_release
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("{\n  let x = 42;\n  /abc/g;\n  x;\n}\n"), "42");

;__ce.end(undefined);
