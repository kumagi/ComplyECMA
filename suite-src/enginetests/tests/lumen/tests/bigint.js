/*---
description: lumen tests::bigint
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof 10n
;
checkEval((10n + 20n).toString(), "30");
checkEval((2n ** 10n).toString(), "1024");
checkEval(10n === 10n, "true");
checkEval(10n == 10, "true");
checkEval(10n < 20, "true");
checkEval(BigInt(42).toString(), "42");
checkEval(BigInt('100') + 1n === 101n, "true");
checkEval((-5n).toString(), "-5");
checkEval((255n).toString(16), "ff");
checkEval(0xffn.toString(), "255");
let x = 5n; x++; checkEval(x.toString(), "6");
checkEval(Number(123n), "123");
checkEval(String(99n), "99");

;__ce.end(undefined);
