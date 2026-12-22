/*---
description: jillclimb array_callback::public::typed_indices
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const source = [1, 0], dest = new Uint8Array(2);
source.constructor = {
  [Symbol.species]: function() {
    return dest;
  },
};
const out = source.map(x => ({
  valueOf() {
    source[1] = 7;
    return x + 256;
  },
}));
checkEval(out === dest && Array.prototype.every.call(dest, x => x > 0)
  && Array.prototype.some.call(dest, x => x === 7)
  && Array.prototype.reduce.call(dest, (a, b) => a + b) === 8, "true");


;__ce.end(undefined);
