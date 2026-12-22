/*---
description: jillclimb vm::bigint::builtin_calls_and_conversion_hooks_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((12345678901234567890n).toLocaleString() === "12,345,678,901,234,567,890", "true");


;__ce.end(undefined);
