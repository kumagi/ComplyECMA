/*---
description: jillclimb array_search::primitive_receiver_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = [123456789123456789n, "a" + "b"];
checkEval(a.includes(123456789123456788n + 1n) && a.indexOf("ab") === 1, "true");


;__ce.end(undefined);
