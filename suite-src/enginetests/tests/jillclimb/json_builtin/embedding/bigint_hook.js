/*---
description: jillclimb json_builtin::embedding::bigint_hook
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const n = 9007199254740993n;
let caught = false;
try {
  JSON.stringify(n);
} catch (e) {
  caught = e instanceof TypeError;
}
BigInt.prototype.toJSON = function(k) {
  "use strict";
  if (k !== "n" || this !== n) throw 1;
  return JSON.rawJSON(this);
};
checkEval(JSON.stringify({ n: n }) === "{\"n\":9007199254740993}" && caught, "true");


;__ce.end(undefined);
