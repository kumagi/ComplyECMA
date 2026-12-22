/*---
description: jillclimb date_builtin::embedding::parse_integer
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var hints = "";
var input = {};
input[Symbol.toPrimitive] = function(hint) {
  hints += hint;
  return 2020n;
};
BigInt.prototype.toString = function() {
  throw 12;
};
var caught = false;
try {
  new Date(input);
} catch (err) {
  caught = err instanceof TypeError;
}
checkEval(caught && Date.parse(input) === 1577836800000 && hints === "defaultstring"
  && Date.parse(1970n) === 0, "true");


;__ce.end(undefined);
