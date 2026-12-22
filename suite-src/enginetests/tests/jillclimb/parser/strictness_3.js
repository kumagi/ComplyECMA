/*---
description: jillclimb parser::strictness_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function f() { \"\\8\"; \"use strict\"; }");

;__ce.end(undefined);
