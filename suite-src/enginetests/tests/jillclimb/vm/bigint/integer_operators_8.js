/*---
description: jillclimb vm::bigint::integer_operators_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const overflow = (1n << 1024n) - (1n << 970n);
checkEval(Number(overflow - 1n) === Number.MAX_VALUE && Number(overflow) === Infinity
  && overflow < Infinity && -overflow > -Infinity, "true");


;__ce.end(undefined);
