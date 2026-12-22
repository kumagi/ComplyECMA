/*---
description: jillclimb wasm_js::gc_prevent_extensions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "return !Reflect.isExtensible(value)\n  && Reflect.preventExtensions(value) === false\n  && rejected(() => Object.preventExtensions(value));\n");

;__ce.end(undefined);
