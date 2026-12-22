/*---
description: jillclimb array_join::public::typed_length_and_indices_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
BigInt.prototype.toString = function() {
  throw 17;
};
var a = new BigUint64Array([-1n, 0n]);
checkEval(a.join(2n) === "1844674407370955161520"
  && a.toString() === "18446744073709551615,0", "true");


;__ce.end(undefined);
