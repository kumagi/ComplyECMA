/*---
description: jillclimb view_reference::missing_index_conversion_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
var a = new BigUint64Array(0);
a[0] = 1;

});

;__ce.end(undefined);
