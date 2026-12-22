/*---
description: jillclimb vm::bigint::builtin_calls_and_conversion_hooks_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
BigInt.asIntN(0, 2);

});

;__ce.end(undefined);
