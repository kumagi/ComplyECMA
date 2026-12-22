/*---
description: jillclimb vm::bigint::integer_operators_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const carry = 0xffffffffffffffffn + 1n;
checkEval((carry ^ -1n) === -0x10000000000000001n
  && (carry ^ -carry) === -0x20000000000000000n, "true");


;__ce.end(undefined);
