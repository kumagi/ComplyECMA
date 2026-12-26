/*---
description: otto global::Test_isNaN
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
isNaN(0)
;
checkEval(isNaN("Xyzzy"), "true");
checkEval(isNaN(), "true");
checkEval(isNaN(NaN), "true");
checkEval(isNaN(Infinity), "false");
checkEval(isNaN.length === 1, "true");
checkEval(isNaN.prototype === undefined, "true");

;__ce.end(undefined);
