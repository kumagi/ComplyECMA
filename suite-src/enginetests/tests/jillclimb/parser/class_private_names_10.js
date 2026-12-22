/*---
description: jillclimb parser::class_private_names_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "(class extends obj.#x { #x })");

;__ce.end(undefined);
