/*---
description: lumen tests::bigint_typed_arrays
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new BigInt64Array(3); a[0] = 5n; a[1] = -2n; a[0] + a[1]
;
typeof BigInt64Array
;
var a = new BigUint64Array([1n, 2n, 3n]); checkEval(a.length, "3");
var a = new BigInt64Array([10n]); checkEval(typeof a[0], "bigint");
var a = new BigUint64Array(1); a[0] = -1n; checkEval(a[0], "18446744073709551615");
checkEval(new BigInt64Array(2).BYTES_PER_ELEMENT, "8");

;__ce.end(undefined);
