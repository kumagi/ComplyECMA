/*---
description: jillclimb typed_visit::searches_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new BigInt64Array([1n, 2n, 3n]);
checkEval(a.findLast(function(x) {
  return x < 3n;
}) === 2n, "true");


;__ce.end(undefined);
