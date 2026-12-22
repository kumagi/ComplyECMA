/*---
description: jillclimb vm::bigint::builtin_calls_and_conversion_hooks_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0xffffn).toString(16) === "ffff", "true");


;__ce.end(undefined);
