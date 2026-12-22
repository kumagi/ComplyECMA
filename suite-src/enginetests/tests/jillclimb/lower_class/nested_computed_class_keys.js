/*---
description: jillclimb lower_class::nested_computed_class_keys
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "class C { [");

;__ce.end(undefined);
