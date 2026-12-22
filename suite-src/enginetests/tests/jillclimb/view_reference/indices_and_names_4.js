/*---
description: jillclimb view_reference::indices_and_names_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new BigUint64Array(1);
a[0n] = -1n;
checkEval(a[0] === 18446744073709551615n, "true");


;__ce.end(undefined);
