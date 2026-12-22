/*---
description: jillclimb parser::script_declarations_14
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "try {} catch (x) { function x() {} }");

;__ce.end(undefined);
