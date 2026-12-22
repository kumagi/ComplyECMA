/*---
description: jillclimb vm::bigint::canonical_literals_drive_branches_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Number.isNaN(Number("-0x10")) && -0X10n === BigInt("-16")
  && parseInt("-0X10") === -16, "true");


;__ce.end(undefined);
