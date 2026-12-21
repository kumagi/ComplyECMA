/*---
description: lumen tests::math_sum_precise
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
Math.sumPrecise([1,2,3])
;
checkEval(Math.sumPrecise([1, 1e100, 1, -1e100]), "2");
checkEval(1/Math.sumPrecise([]), "-Infinity");
checkEval(Number.isNaN(Math.sumPrecise([Infinity, -Infinity])), "true");
checkEval(Math.sumPrecise([Infinity, 5]), "Infinity");
});

testCase(1, function () {
checkThrows("TypeError", function () {
Math.sumPrecise([1, '2'])
});
});

;__ce.end(undefined);
