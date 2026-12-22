/*---
description: jillclimb reflect_builtin::embedding::exceptions_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
Reflect.set([], "length", 1.2);

});

;__ce.end(undefined);
