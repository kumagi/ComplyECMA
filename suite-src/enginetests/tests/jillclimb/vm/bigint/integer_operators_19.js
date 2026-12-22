/*---
description: jillclimb vm::bigint::integer_operators_19
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
1n ** -1n;

});

;__ce.end(undefined);
