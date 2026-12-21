/*---
description: lumen tests::array_length_index
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a=[]; a[4294967295]=1; a.length
;
var a=[]; a[4294967294]=1; checkEval(a.length, "4294967295");
var a=[]; a[5]=1; checkEval(a.length, "6");
var a=[]; a['foo']=1; checkEval(a.length, "0");
checkEval([1,2,3].length, "3");
var a=[]; a[4294967295]=1; checkEval(a[4294967295], "1");
});

testCase(1, function () {
checkThrows("RangeError", function () {
var a=[]; a.length=4294967296
});
});

;__ce.end(undefined);
