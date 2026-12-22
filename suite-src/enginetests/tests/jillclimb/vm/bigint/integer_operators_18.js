/*---
description: jillclimb vm::bigint::integer_operators_18
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
1n / 0n;

});

;__ce.end(undefined);
