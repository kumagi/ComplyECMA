/*---
description: jillclimb restore_work::private_method_brands_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "#read() { return C.#answer; } read() { return this.#read(); } }");

;__ce.end(undefined);
