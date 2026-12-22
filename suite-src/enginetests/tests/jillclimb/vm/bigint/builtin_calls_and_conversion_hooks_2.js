/*---
description: jillclimb vm::bigint::builtin_calls_and_conversion_hooks_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(BigInt.asUintN(64, "-1") === 0xffff_ffff_ffff_ffffn, "true");


;__ce.end(undefined);
