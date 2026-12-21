/*---
description: go-quickjs TestArrayIterationRespectsTheProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(Array.prototype.values === Array.prototype[Symbol.iterator]), "true");
});

testCase(1, function () {
Array.prototype[Symbol.iterator] = function* () { yield 9; };
		  checkEval([...[1, 2]].join(","), "9");
});

testCase(5, function () {
checkThrows("TypeError", function () {
delete Array.prototype[Symbol.iterator];
var [a] = [1, 2];
});
});

testCase(6, function () {
checkThrows("TypeError", function () {
delete Array.prototype[Symbol.iterator];
[...[1, 2]];
});
});

testCase(7, function () {
checkThrows("TypeError", function () {
delete Array.prototype[Symbol.iterator];
function f([x]) {} f([1]);
});
});

testCase(8, function () {
checkThrows("TypeError", function () {
delete Array.prototype[Symbol.iterator];
for (const x of [1]) {}
});
});

;__ce.end(undefined);
