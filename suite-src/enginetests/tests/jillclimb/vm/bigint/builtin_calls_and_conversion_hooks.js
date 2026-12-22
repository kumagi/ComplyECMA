/*---
description: jillclimb vm::bigint::builtin_calls_and_conversion_hooks
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(BigInt("18446744073709551615") === 0xffff_ffff_ffff_ffffn, "true");


;__ce.end(undefined);
