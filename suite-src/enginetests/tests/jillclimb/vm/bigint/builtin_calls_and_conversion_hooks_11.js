/*---
description: jillclimb vm::bigint::builtin_calls_and_conversion_hooks_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
new BigInt(1);

});

;__ce.end(undefined);
