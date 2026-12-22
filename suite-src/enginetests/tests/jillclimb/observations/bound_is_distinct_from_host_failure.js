/*---
description: jillclimb observations::bound_is_distinct_from_host_failure
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
BigInt.asUintN(9007199254740991, -1n);

});

;__ce.end(undefined);
