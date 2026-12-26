/*---
description: njs unit::Largest_positive_double_prev_double_INFINITY_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((1.23e+20).toFixed(2), "123000000000000000000.00");
});

testCase(1, function () {
checkEval((1.23e-10).toFixed(2), "0.00");
});

testCase(2, function () {
checkEval((1.23e-10).toFixed(15), "0.000000000123000");
});

testCase(3, function () {
checkEval((1.23e-10).toFixed(100), "0.0000000001229999999999999888422768137255427361997917046210204716771841049194335937500000000000000000");
});

testCase(4, function () {
checkEval(NaN.toFixed(1), "NaN");
});

;__ce.end(undefined);
