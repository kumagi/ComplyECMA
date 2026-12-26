/*---
description: otto array::TestArray_filter
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
[].filter("abc")
});
});

testCase(1, function () {
[].filter(function() { return 1 }).length
;
checkEval([1,2,3].filter(function() { return false }).length, "0");
checkEval([1,2,3].filter(function() { return true }), "1,2,3");
});

;__ce.end(undefined);
