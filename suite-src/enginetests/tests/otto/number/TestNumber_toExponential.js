/*---
description: otto number::TestNumber_toExponential
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("RangeError", function () {
(1).toExponential(101);
        
});
});

testCase(1, function () {
new Number(451).toExponential(2)
;
checkEval(77.1234.toExponential(), "7.71234e+1");
checkEval(77.1234.toExponential(4), "7.7123e+1");
checkEval(77.1234.toExponential(2), "7.71e+1");
checkEval(77 .toExponential(), "7.7e+1");
checkEval((3).toExponential(2), "3.00e+0");
checkEval((0.00015).toExponential(1), "1.5e-4");
checkEval([(25).toExponential(0), (-25).toExponential(0), (1.25).toExponential(1)].join(), "3e+1,-3e+1,1.3e+0");
checkEval([(0).toExponential(), (-0).toExponential(2), (1e23).toExponential(15)].join(), "0e+0,0.00e+0,9.999999999999999e+22");
checkEval([Infinity.toExponential(), (-Infinity).toExponential(-1), NaN.toExponential(200)].join(), "Infinity,-Infinity,NaN");

            var n = new Number(25);
            n.valueOf = function () { return 7; };
            checkEval(n.toExponential(1), "2.5e+1");
        
});

;__ce.end(undefined);
