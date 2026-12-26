/*---
description: otto math::TestMath_trunc
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Math.trunc(-Infinity)
;
checkEval(Math.trunc(Infinity), "Infinity");
checkEval(Math.trunc(-0.123), "0");
checkEval(Math.trunc(0.123), "0");
checkEval(Math.trunc(-0), "0");
checkEval(Math.trunc(0), "0");
checkEval(Math.trunc("-1.123"), "-1");
checkEval(Math.trunc(13.37), "13");
checkEval(Math.trunc(42.84), "42");

;__ce.end(undefined);
