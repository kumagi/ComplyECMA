/*---
description: jillclimb typed_slice::shrink_past_start
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const bytes = new ArrayBuffer(8, { maxByteLength: 10 });
const a = new Uint16Array(bytes);
const target = new Uint16Array([71, 72]);
let requested;
a.constructor = {
  [Symbol.species]: function(n) {
    requested = n;
    bytes.resize(3);
    return target;
  },
};
const result = a.slice(2);
checkEval(requested === 2 && a.length === 1 && result === target
  && target[0] === 71 && target[1] === 72, "true");


;__ce.end(undefined);
