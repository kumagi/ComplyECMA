/*---
description: jillclimb wasm_js::gc_bound_mutation_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "return rejected(Reflect.deleteProperty.bind(null, value, 0))\n  && rejected(Reflect.set.bind(null, value, 0, 1));\n");

;__ce.end(undefined);
