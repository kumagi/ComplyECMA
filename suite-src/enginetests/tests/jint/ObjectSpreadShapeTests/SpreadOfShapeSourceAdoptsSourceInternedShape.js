/*---
description: jint ObjectSpreadShapeTests::SpreadOfShapeSourceAdoptsSourceInternedShape
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var src = { a: 1, b: 2, c: 3, d: 4 };
;
src
;
({ ...src })
;
({ ...src })
;
({ ...src, x: 1 })
;
({ ...src, x: 2 })
;
checkEval(Object.keys({ ...src, x: 1 }).join(), "a,b,c,d,x");

;__ce.end(undefined);
