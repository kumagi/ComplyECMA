/*---
description: jillclimb operand::hooks::fractional_strings_are_unordered
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function fraction() {
  return "1.5";
}
const a = { valueOf: fraction };
const b = {};
b[Symbol.toPrimitive] = fraction;
checkEval(!(0n < a) && !(0n < b) && !(b > 0n) && !(a >= 0n) && !(0n <= b), "true");


;__ce.end(undefined);
