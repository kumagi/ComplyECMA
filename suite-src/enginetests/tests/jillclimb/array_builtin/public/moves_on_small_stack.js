/*---
description: jillclimb array_builtin::public::moves_on_small_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const row = [8, 9];
checkEval(row.unshift(7) === 3 && row.shift() === 7 && row[0] === 8 && row[1] === 9, "true");


;__ce.end(undefined);
