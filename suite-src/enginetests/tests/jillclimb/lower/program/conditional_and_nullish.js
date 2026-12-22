/*---
description: jillclimb lower::program::conditional_and_nullish
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(1 ? 2 : 3 ?? 4, "2");


;__ce.end(undefined);
