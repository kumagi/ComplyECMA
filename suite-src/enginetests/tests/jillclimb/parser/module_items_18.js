/*---
description: jillclimb parser::module_items_18
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "const a = 1; export {a} with {type: 'json'}");

;__ce.end(undefined);
