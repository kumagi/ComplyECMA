/*---
description: jillclimb vm_private::snapshot::large_private_class_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "static #middle = 13; static #last = 17;\n                     static sum() { return this.#first + this.#middle + this.#last }\n                     } C.sum()");

;__ce.end(undefined);
