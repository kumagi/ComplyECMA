/*---
description: jillclimb enumerate::embedding::integer_indices_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = new BigUint64Array(2), names = "", child = Object.create(a);
Object.defineProperty(child, "0", { value: 1 });
Object.defineProperty(a, "extra", { value: 2, enumerable: true });
for (let k in new Proxy(child, {})) names += k + " ";
checkEval(names === "1 extra ", "true");


;__ce.end(undefined);
