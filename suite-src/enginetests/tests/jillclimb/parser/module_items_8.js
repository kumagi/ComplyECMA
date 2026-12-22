/*---
description: jillclimb parser::module_items_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function f() { export {} }");

;__ce.end(undefined);
