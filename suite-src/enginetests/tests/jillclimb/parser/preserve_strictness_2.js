/*---
description: jillclimb parser::preserve_strictness_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "'use strict'; 0;1;2;3;4;5;077;");

;__ce.end(undefined);
