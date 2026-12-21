/*---
description: go-quickjs TestArraySort
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([3, 1, 2].sort().join(","), "1,2,3");
});

testCase(1, function () {
checkEval([3, 1, 2].sort((x, y) => x - y).join(","), "1,2,3");
});

testCase(2, function () {
checkEval([10, 9].sort().join(","), "10,9");
});

testCase(3, function () {
var a = [2, 1]; checkEval(String(a.sort() === a), "true");
});

testCase(4, function () {
var a = [, 1, undefined, 2]; a.sort();
		  checkEval([a.length, String(a[0]), String(a[2]), a.hasOwnProperty(3)].join(","), "4,1,undefined,false");
});

testCase(5, function () {
var seen = 0; [undefined, 1].sort((x, y) => { seen++; return 0; });
		  checkEval(String(seen), "0");
});

testCase(6, function () {
checkEval([undefined, 3, 1, 2].sort((a, b) => {
		    if (a === undefined || b === undefined) throw 1;
		    return {valueOf() { return a - b }};
		  }).join(), "1,2,3,");
});

testCase(7, function () {
checkEval((0, eval)("var hits = 0, marker = {};\n\t\t  try {\n\t\t    new BigInt64Array([3n, 2n, 1n]).sort((a, b) => ({\n\t\t      valueOf() { hits++; throw marker }\n\t\t    }));\n\t\t  } catch (e) { [e === marker, hits].join() }"), "true,1");
});

testCase(8, function () {
var o = {0: "b", 1: "a", length: 2};
		  Array.prototype.sort.call(o); checkEval([o[0], o[1]].join(","), "a,b");
});

testCase(9, function () {
var a = [1, 2, 3]; a.sort((x, y) => { a.length = 1; return x - y; });
		  checkEval(String(a.length), "3");
});

testCase(10, function () {
var a = [3, 1, 2];
		  try { a.sort(() => { throw new Error("x"); }) } catch (e) { }
		  checkEval(String(a.length), "3");
});

testCase(11, function () {
checkEval([{k: 1, i: 0}, {k: 0, i: 1}, {k: 1, i: 2}, {k: 0, i: 3}]
		    .sort((x, y) => x.k - y.k).map(o => o.i).join(","), "1,3,0,2");
});

testCase(12, function () {
checkThrows("TypeError", function () {
[1, 2].sort(1)
});
});

testCase(13, function () {
checkThrows("TypeError", function () {
[1, 2].sort(null)
});
});

testCase(14, function () {
checkThrows("TypeError", function () {
[1, 2].sort({})
});
});

testCase(15, function () {
checkThrows("TypeError", function () {
Array.prototype.sort.call(null, undefined)
});
});

testCase(16, function () {
checkThrows("TypeError", function () {
var a = [2, 1]; Object.freeze(a); a.sort()
});
});

;__ce.end(undefined);
