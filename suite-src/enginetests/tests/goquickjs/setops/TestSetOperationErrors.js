/*---
description: go-quickjs TestSetOperationErrors
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
new Set().union([1,2])
});
});

testCase(1, function () {
checkThrows("TypeError", function () {
new Set().union({size: NaN, has() {}, keys() {}})
});
});

testCase(2, function () {
checkThrows("TypeError", function () {
new Set().union({size: 1, has: 1, keys() {}})
});
});

testCase(3, function () {
checkThrows("TypeError", function () {
new Set().union({size: 1, has() {}, keys: 1})
});
});

testCase(4, function () {
checkThrows("RangeError", function () {
new Set().union({size: -1, has() {}, keys() {}})
});
});

testCase(5, function () {
checkThrows("TypeError", function () {
new Set().union(1)
});
});

testCase(6, function () {
checkThrows("TypeError", function () {
Set.prototype.union.call([], new Set())
});
});

testCase(7, function () {
checkThrows("TypeError", function () {
Set.prototype.union.call(new Map(), new Set())
});
});

;__ce.end(undefined);
