/*---
description: jillclimb array_join::public::typed_separator_effects_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var sep = {
    toString: function() {
      throw 17;
    },
  },
  n = 0;
try {
  Uint8Array.prototype.join.call([], sep);
} catch (e) {
  if (e instanceof TypeError) n++;
}
try {
  new Int32Array(0).join(sep);
} catch (e) {
  if (e === 17) n++;
}
checkEval(n === 2, "true");


;__ce.end(undefined);
