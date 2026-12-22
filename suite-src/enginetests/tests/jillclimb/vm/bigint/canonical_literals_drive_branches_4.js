/*---
description: jillclimb vm::bigint::canonical_literals_drive_branches_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(0x10n === BigInt("0X10") && Number.isNaN(Number("0x1_0"))
  && parseInt("0x1_0") === 1, "true");


;__ce.end(undefined);
