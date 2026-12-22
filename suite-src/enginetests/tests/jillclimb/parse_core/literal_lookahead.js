/*---
description: jillclimb parse_core::literal_lookahead
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "λ + '\\xG1'");

;__ce.end(undefined);
