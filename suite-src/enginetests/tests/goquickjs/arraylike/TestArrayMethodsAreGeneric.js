/*---
description: go-quickjs TestArrayMethodsAreGeneric
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {length: 3, 0: "a", 1: "b", 2: "c"}; checkEval(Array.prototype.map.call(o, x => x).join(","), "a,b,c");
});

testCase(1, function () {
var o = {length: 3, 0: "a", 1: "b", 2: "c"}; checkEval(Array.prototype.filter.call(o, x => x > "a").join(","), "b,c");
});

testCase(2, function () {
var o = {length: 3, 0: "a", 1: "b", 2: "c"}; checkEval(Array.prototype.join.call(o, "-"), "a-b-c");
});

testCase(3, function () {
var o = {length: 3, 0: "a", 1: "b", 2: "c"}; checkEval(Array.prototype.slice.call(o, 1).join(","), "b,c");
});

testCase(4, function () {
var o = {length: 3, 0: "a", 1: "b", 2: "c"}; checkEval(String(Array.prototype.indexOf.call(o, "b")), "1");
});

testCase(5, function () {
var o = {length: 3, 0: "a", 1: "b", 2: "c"}; checkEval(String(Array.prototype.lastIndexOf.call(o, "c")), "2");
});

testCase(6, function () {
var o = {length: 3, 0: "a", 1: "b", 2: "c"}; checkEval(String(Array.prototype.includes.call(o, "c")), "true");
});

testCase(7, function () {
var o = {length: 3, 0: "a", 1: "b", 2: "c"}; checkEval(Array.prototype.concat.call([], o).length + "," +
		        Array.prototype.concat.call([1], 2).join(","), "1,1,2");
});

testCase(8, function () {
var o = {length: 3, 0: 1, 1: 2, 2: 3}; checkEval(String(Array.prototype.reduce.call(o, (a, b) => a + b)), "6");
});

testCase(9, function () {
var o = {length: 3, 0: 1, 1: 2, 2: 3}; checkEval(String(Array.prototype.reduceRight.call(o, (a, b) => a + b)), "6");
});

testCase(10, function () {
var o = {length: 3, 0: 1, 1: 2, 2: 3}; checkEval(String(Array.prototype.every.call(o, x => x > 0)), "true");
});

testCase(11, function () {
var o = {length: 3, 0: 1, 1: 2, 2: 3}; checkEval(String(Array.prototype.some.call(o, x => x > 2)), "true");
});

testCase(12, function () {
var o = {length: 3, 0: 1, 1: 2, 2: 3}; checkEval(String(Array.prototype.find.call(o, x => x > 1)), "2");
});

testCase(13, function () {
var o = {length: 3, 0: 1, 1: 2, 2: 3}; checkEval(String(Array.prototype.findIndex.call(o, x => x > 1)), "1");
});

testCase(14, function () {
var o = {length: 3, 0: 1, 1: 2, 2: 3}; checkEval(String(Array.prototype.findLast.call(o, x => x < 3)), "2");
});

testCase(15, function () {
var o = {length: 3, 0: 1, 1: 2, 2: 3}; var out = []; Array.prototype.forEach.call(o, x => out.push(x)); checkEval(out.join(","), "1,2,3");
});

testCase(16, function () {
function f() { return Array.prototype.map.call(arguments, x => x * 2).join(","); }
		  checkEval(f(1, 2, 3), "2,4,6");
});

testCase(17, function () {
checkEval(Array.prototype.map.call("abc", c => c.toUpperCase()).join(""), "ABC");
});

testCase(18, function () {
var seen; [7].map(function (v, i, arr) { seen = [v, i, arr.length].join(":"); });
		  checkEval(seen, "7:0:1");
});

testCase(19, function () {
checkEval([1].map(function () { return this.x; }, {x: 9}).join(","), "9");
});

;__ce.end(undefined);
