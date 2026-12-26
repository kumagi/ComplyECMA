/*---
description: otto number::TestNumber_toPrecision
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("RangeError", function () {
(1).toPrecision(101);
        
});
});

testCase(1, function () {
new Number(451).toPrecision()
;
checkEval(new Number(451).toPrecision(1), "5e+2");
checkEval(5.123456.toPrecision(), "5.123456");
checkEval(5.123456.toPrecision(5), "5.1235");
checkEval(5.123456.toPrecision(2), "5.1");
checkEval(5.123456.toPrecision(1), "5");
checkEval((1.5).toPrecision(5), "1.5000");
checkEval((0.0006).toPrecision(13), "0.0006000000000000");
checkEval([(123.456).toPrecision(2), (0.00000123).toPrecision(2), (99.5).toPrecision(2)].join(), "1.2e+2,0.0000012,1.0e+2");
checkEval([(0).toPrecision(3), (-0).toPrecision(1), (-1.25).toPrecision(2)].join(), "0.00,0,-1.3");
checkEval([Infinity.toPrecision(), (-Infinity).toPrecision(3), NaN.toPrecision(0)].join(), "Infinity,-Infinity,NaN");

            var n = new Number(NaN);
            n.toString = function () { return 'custom'; };
            checkEval(n.toPrecision(), "NaN");
        

            var n = new Number(1.5);
            n.valueOf = function () { return 7; };
            checkEval(n.toPrecision(2), "1.5");
        
});

;__ce.end(undefined);
