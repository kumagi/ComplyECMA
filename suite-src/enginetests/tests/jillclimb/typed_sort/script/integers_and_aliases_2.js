/*---
description: jillclimb typed_sort::script::integers_and_aliases_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new BigUint64Array([-1n, 0n]);
checkEval(a.sort().at(1) === 18446744073709551615n && a.at(0) === 0n, "true");


;__ce.end(undefined);
