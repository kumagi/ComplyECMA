/*---
description: go-quickjs TestIteratorHelperLimits
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("RangeError", function () {
[1].values().drop()
});
});

testCase(1, function () {
checkThrows("RangeError", function () {
[1].values().drop(undefined)
});
});

testCase(2, function () {
checkThrows("RangeError", function () {
[1].values().drop(NaN)
});
});

testCase(3, function () {
checkThrows("RangeError", function () {
[1].values().drop(-1)
});
});

testCase(4, function () {
checkThrows("RangeError", function () {
[1].values().drop(Number.MAX_SAFE_INTEGER + 1)
});
});

testCase(5, function () {
checkThrows("RangeError", function () {
[1].values().take(NaN)
});
});

testCase(6, function () {
checkThrows("RangeError", function () {
[1].values().take(Number.MAX_SAFE_INTEGER + 1)
});
});

;__ce.end(undefined);
