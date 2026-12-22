/*---
description: jillclimb compatibility::empty_realm
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Array.of(40, 2).reduce((x, y) => x + y), "42");


;__ce.end(undefined);
