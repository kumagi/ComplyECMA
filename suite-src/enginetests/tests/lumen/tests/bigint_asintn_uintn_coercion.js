/*---
description: lumen tests::bigint_asintn_uintn_coercion
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
BigInt.asUintN(8, 258n)
;
checkEval(BigInt.asIntN(8, 255n), "-1");
checkEval(BigInt.asUintN(4, true), "1");
checkEval(BigInt.asUintN('8', '258'), "2");
checkEval(BigInt.prototype[Symbol.toStringTag], "BigInt");
checkEval(Object.prototype.toString.call(Object(1n)), "[object BigInt]");

;__ce.end(undefined);
