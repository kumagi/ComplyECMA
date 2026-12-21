/*---
description: go-quickjs TestSetOperations
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([...new Set([1,2,3]).union(new Set([3,4]))].join(","), "1,2,3,4");
});

testCase(1, function () {
checkEval([...new Set([1,2,3]).intersection(new Set([2,3,4]))].join(","), "2,3");
});

testCase(2, function () {
checkEval([...new Set([1,2,3]).difference(new Set([2]))].join(","), "1,3");
});

testCase(3, function () {
checkEval([...new Set([1,2,3]).symmetricDifference(new Set([3,4]))].join(","), "1,2,4");
});

testCase(4, function () {
checkEval(String(new Set([1,2]).isSubsetOf(new Set([1,2,3]))), "true");
});

testCase(5, function () {
checkEval(String(new Set([1,2,4]).isSubsetOf(new Set([1,2,3]))), "false");
});

testCase(6, function () {
checkEval(String(new Set([1,2,3]).isSupersetOf(new Set([1,2]))), "true");
});

testCase(7, function () {
checkEval(String(new Set([1,2,3]).isSupersetOf(new Set([1,5]))), "false");
});

testCase(8, function () {
checkEval(String(new Set([1,2]).isDisjointFrom(new Set([3,4]))), "true");
});

testCase(9, function () {
checkEval(String(new Set([1,2]).isDisjointFrom(new Set([2,3]))), "false");
});

testCase(10, function () {
checkEval([...new Set([1,2,3]).intersection(new Map([[2,"a"],[3,"b"]]))].join(","), "2,3");
});

testCase(11, function () {
checkEval([...new Set([1,2]).union({size: 1, has: () => true,
		   keys: () => [9][Symbol.iterator]()})].join(","), "1,2,9");
});

testCase(12, function () {
checkEval([...new Set([1,2,3,4,5]).intersection(new Set([4,2]))].join(","), "4,2");
});

testCase(13, function () {
checkEval([...new Set([2,4]).intersection(new Set([1,2,3,4,5]))].join(","), "2,4");
});

testCase(14, function () {
checkEval(String(Object.is([...new Set([1]).union({size: 1, has: () => true,
		   keys: () => [-0][Symbol.iterator]()})][1], 0)), "true");
});

testCase(15, function () {
var a = new Set([1,2]); a.union(new Set([3])); checkEval([...a].join(","), "1,2");
});

testCase(16, function () {
var a = new Set([1,2]); var b = a.union(new Set([3])); checkEval(String(a === b), "false");
});

testCase(17, function () {
checkEval(String(new Set([1]).union(new Set([2])) instanceof Set), "true");
});

testCase(18, function () {
checkEval([Set.prototype.union.length, Set.prototype.isSubsetOf.length].join(","), "1,1");
});

;__ce.end(undefined);
