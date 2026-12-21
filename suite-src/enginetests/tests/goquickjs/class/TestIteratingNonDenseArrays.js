/*---
description: go-quickjs TestIteratingNonDenseArrays
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = [1, 2]; Object.freeze(a); checkEval([...a].join(","), "1,2");
});

testCase(1, function () {
var a = [1, 2]; Object.freeze(a); checkEval(Array.from(a).join(","), "1,2");
});

testCase(2, function () {
var a = [1, 2]; Object.freeze(a);
		  var o = []; for (const x of a) o.push(x); checkEval(o.join(","), "1,2");
});

testCase(3, function () {
var a = [1, 2]; Object.freeze(a); checkEval([...a.keys()].join(","), "0,1");
});

testCase(4, function () {
var a = [1, 2]; Object.freeze(a);
		  checkEval([...a.entries()].map(e => e.join(":")).join(","), "0:1,1:2");
});

testCase(5, function () {
var a = [1, 2]; Object.seal(a); checkEval([...a].join(","), "1,2");
});

testCase(6, function () {
var a = [1, 2]; Object.defineProperty(a, 0, {value: 9}); checkEval([...a].join(","), "9,2");
});

testCase(7, function () {
function f(...r) { return r.join(","); }
		  var a = [1, 2]; Object.freeze(a); checkEval(f(...a), "1,2");
});

testCase(11, function () {
checkEval([...[1, 2, 3]].join(","), "1,2,3");
});

testCase(12, function () {
checkEval([...[1, 2].keys()].join(","), "0,1");
});

;__ce.end(undefined);
