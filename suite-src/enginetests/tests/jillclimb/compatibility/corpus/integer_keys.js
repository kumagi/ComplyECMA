/*---
description: jillclimb compatibility::corpus::integer_keys
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// The zero key and two nonzero keys share a restored collection.
const keys = new Map([[0n, 3n], [3n, -2n], [-2n, 0n]]);
checkEval(true, "true");


;__ce.end(undefined);
