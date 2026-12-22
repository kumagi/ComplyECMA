/*---
description: jillclimb vm::bigint::builtin_calls_and_conversion_hooks_12
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
new Temporal.Instant("0X100000000000000000000000000000001");

});

;__ce.end(undefined);
