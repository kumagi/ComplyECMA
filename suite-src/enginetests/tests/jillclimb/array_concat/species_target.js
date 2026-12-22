/*---
description: jillclimb array_concat::species_target
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let order = 0;
const target = {
  set 0(x) {
    throw 99;
  },
  set length(x) {
    if (x !== 3 || this[0] !== 8 || this[1] !== 9) throw 98;
    order = order * 10 + 3;
  },
};
const src = [8];
src.constructor = {};
src.constructor[Symbol.species] = function(n) {
  if (n !== 0) throw 97;
  order = 1;
  return target;
};
Object.defineProperty(src, Symbol.isConcatSpreadable, {
  get: function() {
    order = order * 10 + 2;
    return undefined;
  },
});
checkEval(src.concat(9, new Array(1)) === target && order === 123 && !(2 in target), "true");


;__ce.end(undefined);
