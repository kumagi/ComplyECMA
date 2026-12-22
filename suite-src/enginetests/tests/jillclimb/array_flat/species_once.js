/*---
description: jillclimb array_flat::species_once
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const t = {
  set 0(x) {
    throw 1;
  },
  set length(n) {
    throw 2;
  },
};
let calls = 0;
const x = [1, 2];
Object.defineProperty(x, "constructor", {
  get: function() {
    throw 3;
  },
});
const a = [x, x];
a.constructor = {};
a.constructor[Symbol.species] = function(n) {
  if (n !== 0) throw 4;
  calls++;
  return t;
};
checkEval(a.flat() === t && t[0] === 1 && t[3] === 2 && calls === 1, "true");


;__ce.end(undefined);
