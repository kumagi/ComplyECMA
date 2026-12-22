/*---
description: jillclimb builtin_work::bigint_sorting
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
BigInt.prototype.toString = function() {
  throw 1;
};
const big = 10000000000000000000002n;
const ary = [3n, big, -7n, 0n, 22];
const copy = ary.toSorted();
let threw = false;
try {
  ary.sort(() => 3n);
} catch (e) {
  threw = e instanceof TypeError;
}
checkEval(threw && ary[0] === 3n && copy[0] === -7n && copy[1] === 0n
  && copy[2] === big && copy[3] === 22 && copy[4] === 3n, "true");


;__ce.end(undefined);
