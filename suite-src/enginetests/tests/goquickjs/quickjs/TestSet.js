/*---
description: go-quickjs TestSet
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(new Set([1,2,2,3]).size, "3");
});

testCase(1, function () {
checkEval([...new Set([3,1,3,2])].join(","), "3,1,2");
});

testCase(2, function () {
checkEval(new Set([1]).has(1), "true");
});

testCase(3, function () {
const s = new Set(); s.add(1).add(2); checkEval(s.size, "2");
});

testCase(4, function () {
const s = new Set([1]); s.delete(1); checkEval(s.size, "0");
});

testCase(5, function () {
checkEval(Object.prototype.toString.call(new Set()), "[object Set]");
});

testCase(6, function () {
checkEval([...new Set("hello")].join(""), "helo");
});

;__ce.end(undefined);
