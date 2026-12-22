/*---
description: jillclimb subject::object_scope_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
throw new RangeError("example");

});

;__ce.end(undefined);
