/*---
description: jillclimb typed_visit::visits_and_short_circuits_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(1);
Object.defineProperty(a, "length", {
  get: function() {
    throw 1;
  },
});
checkEval(a.every(function(v) {
  return v === 0;
}), "true");


;__ce.end(undefined);
