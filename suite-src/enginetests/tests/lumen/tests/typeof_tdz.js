/*---
description: lumen tests::typeof_tdz
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("ReferenceError", function () {
{ typeof q; let q; }
});
});

testCase(1, function () {
typeof undeclaredXYZ
;
checkEval((0, eval)("{ let a=1; typeof a }"), "number");
});

;__ce.end(undefined);
