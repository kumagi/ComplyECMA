/*---
description: jillclimb regexp_builtin::provider::independent_compile_failures
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("{\n  let x = 5;\n  x;\n}\n"), "5");

;__ce.end(undefined);
