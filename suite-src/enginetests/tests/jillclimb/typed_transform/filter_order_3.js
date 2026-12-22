/*---
description: jillclimb typed_transform::filter_order_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(0), calls = 0;
Object.defineProperty(a, "constructor", {
  get: function() {
    calls++;
    return undefined;
  },
});
checkEval(a.filter(() => 1).length === 0 && a.map(() => 1).length === 0 && calls === 2, "true");


;__ce.end(undefined);
