/*---
description: otto runtime::TestComparisonRelational
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
0 < 0
;
checkEval(0 > 0, "false");
checkEval(0 <= 0, "true");
checkEval(0 >= 0, "true");
checkEval('   0' >= 0, "true");
checkEval('_   0' >= 0, "false");

;__ce.end(undefined);
