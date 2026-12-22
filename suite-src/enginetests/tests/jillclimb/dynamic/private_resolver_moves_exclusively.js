/*---
description: jillclimb dynamic::private_resolver_moves_exclusively
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "(#key in a) && (#key in b)");

;__ce.end(undefined);
