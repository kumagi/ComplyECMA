/*---
description: go-quickjs TestArrays
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([1,2,3].length, "3");
});

testCase(1, function () {
checkEval([1,2,3][1], "2");
});

testCase(2, function () {
const a = [1,2,3]; a[0] = 9; checkEval(a[0], "9");
});

testCase(3, function () {
checkEval([1,2,3].join('-'), "1-2-3");
});

testCase(4, function () {
checkEval([1,2,3].map(x => x * 2).join(','), "2,4,6");
});

testCase(5, function () {
checkEval([1,2,3,4].filter(x => x % 2 === 0).join(','), "2,4");
});

testCase(6, function () {
checkEval([1,2,3].reduce((a, b) => a + b), "6");
});

testCase(7, function () {
checkEval([1,2,3].reduce((a, b) => a + b, 10), "16");
});

testCase(8, function () {
checkEval([3,1,2].sort().join(','), "1,2,3");
});

testCase(9, function () {
checkEval([1,2,3].reverse().join(','), "3,2,1");
});

testCase(10, function () {
checkEval([1,2,3].indexOf(2), "1");
});

testCase(11, function () {
checkEval([1,2,3].includes(2), "true");
});

testCase(12, function () {
checkEval([1,2,3].slice(1).join(','), "2,3");
});

testCase(13, function () {
checkEval([1,2,3].slice(-2).join(','), "2,3");
});

testCase(14, function () {
checkEval([1,2].concat([3,4]).join(','), "1,2,3,4");
});

testCase(15, function () {
const a = [1]; a.push(2); checkEval(a.join(','), "1,2");
});

testCase(16, function () {
const a = [1,2]; checkEval(a.pop(), "2");
});

testCase(17, function () {
checkEval([1,2,3].find(x => x > 1), "2");
});

testCase(18, function () {
checkEval([1,2,3].some(x => x > 2), "true");
});

testCase(19, function () {
checkEval([1,2,3].every(x => x > 0), "true");
});

testCase(20, function () {
checkEval(Array.isArray([]), "true");
});

testCase(21, function () {
checkEval(Array.isArray({}), "false");
});

testCase(22, function () {
checkEval([10, 9, 1].sort().join(','), "1,10,9");
});

testCase(23, function () {
checkEval([10, 9, 1].sort((a, b) => a - b).join(','), "1,9,10");
});

;__ce.end(undefined);
