/*---
description: lumen tests::boxed_bigint_wrapper
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof Object(10n)
;
checkEval(BigInt.prototype.toString.call(Object(255n), 16), "ff");
checkEval(BigInt.prototype.valueOf.call(Object(42n)) === 42n, "true");

;__ce.end(undefined);
