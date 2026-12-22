/*---
description: jillclimb wasm_js::gc_prototype
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "return Object.getPrototypeOf(value) === null\n  && Reflect.setPrototypeOf(value, null) === false\n  && Reflect.setPrototypeOf(value, {}) === false\n  && rejected(() => Object.setPrototypeOf(value, null));\n");

;__ce.end(undefined);
