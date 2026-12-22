/*---
description: jillclimb parser::strictness_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "() => { \"\\9\"; \"use strict\"; }");

;__ce.end(undefined);
