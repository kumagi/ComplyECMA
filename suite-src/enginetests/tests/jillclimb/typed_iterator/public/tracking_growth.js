/*---
description: jillclimb typed_iterator::public::tracking_growth
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let b = new ArrayBuffer(1, { maxByteLength: 4 });
let it = new Uint8Array(b).values();
let first = it.next();
b.resize(2);
let second = it.next(), end = it.next();
b.resize(3);
checkEval(first.value === 0 && second.value === 0 && end.done && it.next().done, "true");


;__ce.end(undefined);
