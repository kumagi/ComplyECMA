/*---
description: jillclimb array_join::public::typed_locale_effects_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new BigInt64Array([-2n, 3n]);
BigInt.prototype.toLocaleString = function() {
  "use strict";
  return this + 1n;
};
checkEval(a.toLocaleString() === "-1,4", "true");


;__ce.end(undefined);
