/*---
description: jillclimb typed_visit::reductions_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new BigUint64Array([8n, 3n]);
checkEval(a.reduce(function(x, y) {
  return x - y;
}) === 5n, "true");


;__ce.end(undefined);
