/*---
description: otto array::TestArray_reduceRight
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
[].reduceRight("abc")
});
});

testCase(1, function () {
checkThrows("TypeError", function () {
[].reduceRight(function() {})
});
});

testCase(2, function () {
[].reduceRight(function() {}, 0)
;
[].reduceRight(function() {}, undefined)
;
checkEval(['a','b','c'].reduceRight(function(result, value) { return result+', '+value }), "c, b, a");
checkEval([1,2,3].reduceRight(function(result, value) { return result + value }, 4), "10");
checkEval([1,2,3].reduceRight(function(result, value) { return result + value }), "6");
});

;__ce.end(undefined);
