/*---
description: go-quickjs TestIteratorHelperErrors
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
new Iterator()
});
});

testCase(1, function () {
checkThrows("RangeError", function () {
[1].values().take(-1)
});
});

testCase(2, function () {
checkThrows("RangeError", function () {
[1].values().drop(-1)
});
});

testCase(3, function () {
checkThrows("RangeError", function () {
[1].values().take(NaN)
});
});

testCase(4, function () {
checkThrows("TypeError", function () {
[1].values().map(1)
});
});

testCase(5, function () {
checkThrows("TypeError", function () {
Iterator.prototype.map.call(1, x => x)
});
});

testCase(6, function () {
checkThrows("TypeError", function () {
[].values().reduce((a, b) => a)
});
});

testCase(7, function () {
checkThrows("TypeError", function () {
Iterator.from(1)
});
});

testCase(8, function () {
checkThrows("TypeError", function () {
["a"].values().flatMap(x => x).toArray()
});
});

;__ce.end(undefined);
