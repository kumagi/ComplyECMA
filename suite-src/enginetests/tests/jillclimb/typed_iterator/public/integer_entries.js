/*---
description: jillclimb typed_iterator::public::integer_entries
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let b = new ArrayBuffer(8), view = new DataView(b);
view.setInt32(0, -1, true);
view.setInt32(4, -1, true);
let signed = new BigInt64Array(b).entries().next().value;
let unsigned = new BigUint64Array(b).values().next().value;
checkEval(signed[0] === 0 && signed[1] === -1n && unsigned === 18446744073709551615n, "true");


;__ce.end(undefined);
