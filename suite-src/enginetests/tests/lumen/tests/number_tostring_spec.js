/*---
description: lumen tests::number_tostring_spec
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(1e21)+''
;
checkEval((1e-7)+'', "1e-7");
checkEval((1e20)+'', "100000000000000000000");
checkEval((0.0000001)+'', "1e-7");
checkEval((1e100)+'', "1e+100");
checkEval((5e-324)+'', "5e-324");
checkEval((1.7976931348623157e308)+'', "1.7976931348623157e+308");
checkEval((0.1)+'', "0.1");
checkEval((100)+'', "100");
checkEval((1.5)+'', "1.5");
checkEval((-0)+'', "0");
checkEval((-2.5)+'', "-2.5");
checkEval((1e-6)+'', "0.000001");
checkEval((123.456)+'', "123.456");
checkEval((0.000001)+'', "0.000001");
checkEval((12345678900000000000)+'', "12345678900000000000");
checkEval((255)+'', "255");
checkEval((1000000000000000128)+'', "1000000000000000100");

;__ce.end(undefined);
