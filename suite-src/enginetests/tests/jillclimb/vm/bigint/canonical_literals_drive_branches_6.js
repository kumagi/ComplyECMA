/*---
description: jillclimb vm::bigint::canonical_literals_drive_branches_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(BigInt("017") === 17n && Number("017") === 17 && parseInt("0b11") === 0, "true");


;__ce.end(undefined);
