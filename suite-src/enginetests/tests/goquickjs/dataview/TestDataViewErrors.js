/*---
description: go-quickjs TestDataViewErrors
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("RangeError", function () {
new DataView(new ArrayBuffer(4)).getInt32(1)
});
});

testCase(1, function () {
checkThrows("RangeError", function () {
new DataView(new ArrayBuffer(4)).getInt32(-1)
});
});

testCase(2, function () {
checkThrows("RangeError", function () {
new DataView(new ArrayBuffer(4)).setInt32(4, 0)
});
});

testCase(3, function () {
checkThrows("RangeError", function () {
new DataView(new ArrayBuffer(4), 8)
});
});

testCase(4, function () {
checkThrows("RangeError", function () {
new DataView(new ArrayBuffer(4), 0, 8)
});
});

testCase(5, function () {
checkThrows("TypeError", function () {
new DataView({})
});
});

testCase(6, function () {
checkThrows("TypeError", function () {
new DataView(new Uint8Array(4))
});
});

testCase(7, function () {
checkThrows("TypeError", function () {
DataView(new ArrayBuffer(4))
});
});

testCase(8, function () {
checkThrows("TypeError", function () {
new DataView(new ArrayBuffer(8)).setBigInt64(0, 1)
});
});

testCase(9, function () {
checkThrows("TypeError", function () {
DataView.prototype.getInt32.call({}, 0)
});
});

;__ce.end(undefined);
