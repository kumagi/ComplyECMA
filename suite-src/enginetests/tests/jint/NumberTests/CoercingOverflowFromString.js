/*---
description: jint NumberTests::CoercingOverflowFromString
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Number(1e1000)
;
+1e1000
;
checkEval((+1e1000).toString(), "Infinity");
Number('1e1000')
;
+'1e1000'
;
checkEval((+'1e1000').toString(), "Infinity");
Number(-1e1000)
;
-1e1000
;
checkEval((-1e1000).toString(), "-Infinity");
Number('-1e1000')
;
-'1e1000'
;
checkEval((-'1e1000').toString(), "-Infinity");

;__ce.end(undefined);
