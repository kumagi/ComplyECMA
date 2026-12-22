/*---
description: jillclimb parser::module_items_17
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "const x = 1; export {'x' as y};");

;__ce.end(undefined);
