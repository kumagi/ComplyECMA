/*---
description: jillclimb buffer_builtin::script::species_effects_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(1), n = 0;
b.constructor = {};
b.constructor[Symbol.species] = function() {
  throw 38;
};
try {
  b.slice({
    valueOf: function() {
      b.transfer();
      return 0;
    },
  });
} catch (e) {
  n = e;
}
checkEval(n === 38, "true");


;__ce.end(undefined);
