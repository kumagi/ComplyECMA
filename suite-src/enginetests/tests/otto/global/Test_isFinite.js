/*---
description: otto global::Test_isFinite
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
isFinite(0)
;
checkEval(isFinite("Xyzzy"), "false");
checkEval(isFinite(), "false");
checkEval(isFinite(NaN), "false");
checkEval(isFinite(Infinity), "false");
checkEval(isFinite(new Number(451)), "true");
checkEval(isFinite.length === 1, "true");
checkEval(isFinite.prototype === undefined, "true");

;__ce.end(undefined);
