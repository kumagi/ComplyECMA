/*---
description: jillclimb parser::strictness_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "class C { [010]() {} }");

;__ce.end(undefined);
