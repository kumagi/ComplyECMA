/*---
description: lumen tests::number_methods_fixed
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(123.456).toFixed(2)
;
checkEval((0).toFixed(2), "0.00");
checkEval((1e21).toFixed(2), "1e+21");
checkEval((-0).toFixed(0), "0");
checkEval((-1.5).toFixed(0), "-2");
checkEval((123.456).toPrecision(4), "123.5");
checkEval((12345).toPrecision(2), "1.2e+4");
checkEval((0.0001).toPrecision(1), "0.0001");
checkEval((5).toPrecision(1), "5");
checkEval((0).toPrecision(3), "0.00");
checkEval((123.456).toPrecision(), "123.456");
checkEval((1).toPrecision(5), "1.0000");
checkEval((255).toString(16), "ff");
checkEval((123.456).toExponential(2), "1.23e+2");
checkEval((0.5).toFixed(0), "1");
checkEval((2.5).toFixed(0), "3");
checkEval((4.5).toFixed(0), "5");
checkEval((1.25).toFixed(1), "1.3");
checkEval((-2.5).toFixed(0), "-3");
checkEval((0.15).toFixed(1), "0.1");
checkEval((0.35).toFixed(1), "0.3");
checkEval((0.045).toFixed(2), "0.04");
checkEval((1.005).toFixed(2), "1.00");
checkEval((8.575).toFixed(2), "8.57");
checkEval((9.995).toFixed(2), "9.99");
checkEval((0.996).toFixed(2), "1.00");
checkEval((9.5).toFixed(0), "10");
checkEval((99.5).toFixed(0), "100");
checkEval((1234.5678).toFixed(20), "1234.56780000000003383320");

;__ce.end(undefined);
