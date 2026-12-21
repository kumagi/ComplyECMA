/*---
description: go-quickjs TestArrayToLocaleString
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var n = 0; Number.prototype.toLocaleString = function () { n++; return "N" };
		  checkEval([1, 2].toLocaleString() + "," + n, "N,N,2");
});

testCase(5, function () {
checkEval([].toLocaleString(), "");
});

testCase(8, function () {
checkThrows("TypeError", function () {
[{toLocaleString: 1}].toLocaleString()
});
});

testCase(9, function () {
checkThrows("TypeError", function () {
Array.prototype.toLocaleString.call(null)
});
});

testCase(10, function () {
checkThrows("TypeError", function () {
Uint8Array.prototype.toLocaleString.call({length: 1})
});
});

;__ce.end(undefined);
