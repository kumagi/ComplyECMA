/*---
description: go-quickjs TestComputedKeyAllowsIn
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
const o = {["a" in {a: 1}]: 7}; checkEval(o.true, "7");
});

testCase(1, function () {
class C { ["x" in {x: 0}]() { return 5 } } checkEval(new C().true(), "5");
});

testCase(2, function () {
class C { static ["x" in {}] = 3 } checkEval(C.false, "3");
});

testCase(3, function () {
let s = ""; for (const k in {["a" in {}]: 1}) s += k; checkEval(s, "false");
});

testCase(4, function () {
let n = 0; for ({["a" in {}]: n} of [{false: 8}]); checkEval(n, "8");
});

testCase(5, function () {
let s = ""; for (var i in {a: 1, b: 2}) s += i; checkEval(s, "ab");
});

;__ce.end(undefined);
