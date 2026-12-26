/*---
description: jint SetSameValueZeroTests::NegativeZeroIsNormalized
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Set([-0]).delete(0)
;
var s = new Set([-0]); s.delete(0); checkEval(s.size, "0");
checkEval(new Set([-0, 0]).size, "1");
checkEval(Object.is([...new Set([-0])][0], 0), "true");

;__ce.end(undefined);
