/*---
description: jillclimb atomics_builtin::script::integer_aliases
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new SharedArrayBuffer(8);
var s = new BigInt64Array(b), u = new BigUint64Array(b);
var wide = Atomics.store(s, 0, "36893488147419103231");
var low = Atomics.load(s, 0), old = Atomics.add(u, 0, 1n);
checkEval(wide === 36893488147419103231n && low === -1n && old === 18446744073709551615n
  && Atomics.load(s, 0) === 0n, "true");


;__ce.end(undefined);
