/*---
description: jint ObjectSpreadShapeTests::NonSpreadGeneralLiteralIsNotShapeBuilding
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
({ a: 1, b: 2, fn: function () {} })
;
var src = { a: 1, b: 2 };
;
({ ...src, fn: function () {} })
;
checkEval((function () { var o = { a: 1, b: 2, fn: function () {} }; return o.a + ',' + o.b; })(), "1,2");

;__ce.end(undefined);
