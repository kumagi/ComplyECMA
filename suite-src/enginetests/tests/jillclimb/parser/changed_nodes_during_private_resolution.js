/*---
description: jillclimb parser::changed_nodes_during_private_resolution
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "this.#p;");

;__ce.end(undefined);
