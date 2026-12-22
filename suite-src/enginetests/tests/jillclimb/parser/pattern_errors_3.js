/*---
description: jillclimb parser::pattern_errors_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "[...x = y] = a");

;__ce.end(undefined);
