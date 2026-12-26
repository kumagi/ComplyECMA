/*---
description: otto builtin::TestNumber_isNaN
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Number.isNaN(1)
;
checkEval(Number.isNaN(null), "false");
checkEval(Number.isNaN(), "false");
checkEval(Number.isNaN(Number.NaN), "true");
checkEval(Number.isNaN(0+undefined), "true");

;__ce.end(undefined);
