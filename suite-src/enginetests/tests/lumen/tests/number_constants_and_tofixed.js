/*---
description: lumen tests::number_constants_and_tofixed
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var d=Object.getOwnPropertyDescriptor(Number,'MAX_VALUE'); [d.writable,d.enumerable,d.configurable].join(',')
;
Number.MAX_VALUE = 1; checkEval(Number.MAX_VALUE === 1, "false");
checkEval((3.14159).toFixed(), "3");
checkEval((3.14159).toFixed(2), "3.14");
});

testCase(1, function () {
checkThrows("RangeError", function () {
(1).toFixed(101)
});
});

;__ce.end(undefined);
