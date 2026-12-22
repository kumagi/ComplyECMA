/*---
description: jillclimb vm::bigint::canonical_literals_drive_branches_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(0O1_7n === BigInt("0o17") && Number("0B11") === 0b1_1, "true");


;__ce.end(undefined);
