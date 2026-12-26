/*---
description: otto array::TestArray_reduce
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
[].reduce("abc")
});
});

testCase(1, function () {
checkThrows("TypeError", function () {
[].reduce(function() {})
});
});

testCase(2, function () {
[].reduce(function() {}, 0)
;
[].reduce(function() {}, undefined)
;
checkEval(['a','b','c'].reduce(function(result, value) { return result+', '+value }), "a, b, c");
checkEval([1,2,3].reduce(function(result, value) { return result + value }, 4), "10");
checkEval([1,2,3].reduce(function(result, value) { return result + value }), "6");
});

;__ce.end(undefined);
