/*---
description: jillclimb typed_slice::rejected_results_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint16Array(0), o = {}, log = "";
a.constructor = o;
Object.defineProperty(o, Symbol.species, {
  get: function() {
    throw 8;
  },
});
try {
  a.subarray({
    valueOf: function() {
      throw 4;
    },
  });
} catch (e) {
  log += e;
}
try {
  a.slice();
} catch (e) {
  log += e;
}
checkEval(log === "48", "true");


;__ce.end(undefined);
