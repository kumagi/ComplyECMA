/*---
description: jillclimb parser::restricted_expressions_24
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "'use strict'; a() = b");

;__ce.end(undefined);
