/*---
description: jillclimb typed_sort::script::integers_and_aliases
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new BigInt64Array([
  10n,
  9007199254740993n,
  9007199254740992n,
  -1n,
  -2n,
]);
var b = a.subarray(1, 4);
checkEval(b.sort() === b && a.at(0) === 10n && a.at(1) === -1n
  && a.at(2) === 9007199254740992n && a.at(3) === 9007199254740993n
  && a.at(4) === -2n, "true");


;__ce.end(undefined);
