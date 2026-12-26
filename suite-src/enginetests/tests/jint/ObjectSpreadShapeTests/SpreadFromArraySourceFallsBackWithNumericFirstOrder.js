/*---
description: jint ObjectSpreadShapeTests::SpreadFromArraySourceFallsBackWithNumericFirstOrder
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.keys({ ...[10, 20, 30] }).join()
;
checkEval(Object.values({ ...[10, 20, 30] }).join(), "10,20,30");
checkEval(Object.keys({ ...[1, 2], x: 3 }).join(), "0,1,x");
checkEval(Object.values({ ...Object('ab') }).join(), "a,b");
checkEval(Object.keys({ ...Object('ab') }).join(), "0,1");

;__ce.end(undefined);
