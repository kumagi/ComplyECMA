/*---
description: njs unit::Number_prototype_toPrecision_prec_method_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
Number.prototype.toFixed.call({})
});
});

testCase(1, function () {
checkThrows("RangeError", function () {
(0).toFixed(-1)
});
});

testCase(2, function () {
checkThrows("RangeError", function () {
(0).toFixed(101)
});
});

;__ce.end(undefined);
