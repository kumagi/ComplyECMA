/*---
description: jillclimb enumerate::embedding::integer_indices_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = new Float32Array(2), names = "";
a.last = 3;
for (let k in a) {
  names += k;
  if (k === "0") a.buffer.transfer();
}
checkEval(names === "0last" && a.length === 0, "true");


;__ce.end(undefined);
