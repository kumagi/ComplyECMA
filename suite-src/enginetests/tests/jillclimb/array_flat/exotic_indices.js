/*---
description: jillclimb array_flat::exotic_indices
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let first;
const units = Array.prototype.flatMap.call("a\ud800", (x, i, o) => {
  if (i === 0) first = o;
  else if (first !== o) throw 1;
  return [x];
});
const target = new Uint8Array(2);
const source = [{
  valueOf() {
    source[1] = 3;
    return 258;
  },
}, 0];
source.constructor = {
  [Symbol.species]: function() {
    return target;
  },
};
const result = source.flat();
const copy = Array.prototype.flat.call(target);
checkEval(units.length === 2 && units[0] === "a" && units[1] === "\ud800"
  && result === target && copy.length === 2 && copy[0] === 2 && copy[1] === 3, "true");


;__ce.end(undefined);
