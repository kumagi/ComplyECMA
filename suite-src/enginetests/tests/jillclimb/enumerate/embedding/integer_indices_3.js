/*---
description: jillclimb enumerate::embedding::integer_indices_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let b = new ArrayBuffer(4, { maxByteLength: 8 }),
  a = new Uint8Array(b),
  names = "";
for (let k in a) {
  names += k;
  if (k === "0") b.resize(2);
}
checkEval(names === "01" && a.length === 2, "true");


;__ce.end(undefined);
