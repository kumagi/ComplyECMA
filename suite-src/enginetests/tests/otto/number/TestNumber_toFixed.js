/*---
description: otto number::TestNumber_toFixed
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("RangeError", function () {
new Number("a").toFixed(Number.POSITIVE_INFINITY);
        
});
});

testCase(1, function () {
checkThrows("RangeError", function () {
new Number(1e21).toFixed(Number.POSITIVE_INFINITY);
        
});
});

testCase(2, function () {
checkThrows("RangeError", function () {
var n = new Number(1);
            n.valueOf = function () { throw new Error('called'); };
            n.toFixed(-1);
        
});
});

testCase(3, function () {
new Number(451).toFixed(2)
;
checkEval(12345.6789.toFixed(), "12346");
checkEval(12345.6789.toFixed(1), "12345.7");
checkEval(12345.6789.toFixed(6), "12345.678900");
checkEval((1.23e-20).toFixed(2), "0.00");
checkEval(2.34.toFixed(1), "2.3");
checkEval(-2.34.toFixed(1), "-2.3");
checkEval((-2.34).toFixed(1), "-2.3");

            checkEval([
                new Number(1e21).toFixed(),
                new Number(1e21).toFixed(0),
                new Number(1e21).toFixed(1),
                new Number(1e21).toFixed(1.1),
                new Number(1e21).toFixed(0.9),
                new Number(1e21).toFixed("1"),
                new Number(1e21).toFixed("1.1"),
                new Number(1e21).toFixed("0.9"),
                new Number(1e21).toFixed(Number.NaN),
                new Number(1e21).toFixed("some string")
            ], "1e+21,1e+21,1e+21,1e+21,1e+21,1e+21,1e+21,1e+21,1e+21,1e+21");
    
checkEval([(2.5).toFixed(), (-2.5).toFixed(), (0.5).toFixed(), (1.125).toFixed(2), (1.005).toFixed(2)].join(), "3,-3,1,1.13,1.00");
checkEval([(-0).toFixed(2), (-1e-10).toFixed(2), (0).toFixed()].join(), "0.00,-0.00,0");
checkEval((1).toFixed(25), "1.0000000000000000000000000");
checkEval((0.1).toFixed(30), "0.100000000000000005551115123126");

            var n = new Number(1.25);
            n.valueOf = function () { return 7; };
            checkEval(n.toFixed(1), "1.3");
        
});

;__ce.end(undefined);
