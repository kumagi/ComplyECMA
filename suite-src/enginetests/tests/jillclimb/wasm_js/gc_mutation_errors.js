/*---
description: jillclimb wasm_js::gc_mutation_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "return rejected(() => value.x = 1) && rejected(() => delete value.x);\n");

;__ce.end(undefined);
