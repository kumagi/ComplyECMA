/*---
description: jint NumberTests::PrimitiveNumberMethodsResolveWithoutWrapper
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(3.14159).toFixed(2)
;
checkEval((3.14159).toPrecision(3), "3.14");
checkEval((255).toString(16), "ff");
checkEval((5).toString(2), "101");
checkEval((10).toString(), "10");
(42).valueOf()
;
checkEval((1234).toExponential(2), "1.23e+3");
checkEval((-2.5).toFixed(0), "-3");
checkEval((255)['toString'](16), "ff");
var n = 255; var f = n.toString; checkEval(f.call(255, 16), "ff");
checkEval(typeof (5).nope, "undefined");

;__ce.end(undefined);
