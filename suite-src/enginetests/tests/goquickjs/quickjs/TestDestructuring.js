/*---
description: go-quickjs TestDestructuring
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
const [a, b] = [1, 2]; checkEval(a + ',' + b, "1,2");
});

testCase(1, function () {
const {x, y} = {x: 1, y: 2}; checkEval(x + ',' + y, "1,2");
});

testCase(2, function () {
const {x: a} = {x: 5}; checkEval(a, "5");
});

testCase(3, function () {
const [a = 9] = []; checkEval(a, "9");
});

testCase(4, function () {
const {x = 7} = {}; checkEval(x, "7");
});

testCase(5, function () {
const [[a], [b]] = [[1], [2]]; checkEval(a + ',' + b, "1,2");
});

testCase(6, function () {
const f = ([a, b]) => a + b; checkEval(f([1, 2]), "3");
});

testCase(7, function () {
const f = ({a, b}) => a * b; checkEval(f({a: 3, b: 4}), "12");
});

;__ce.end(undefined);
