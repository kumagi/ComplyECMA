/*---
description: go-quickjs TestArrayMutatorsOnArrayLikes
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {length: 0}; Array.prototype.push.call(o, "x");
		  checkEval([o.length, o[0]].join(","), "1,x");
});

testCase(1, function () {
var o = {length: 2}; checkEval(String(Array.prototype.pop.call(o)) + "," + o.length, "undefined,1");
});

testCase(2, function () {
var o = {0: "a", length: 1};
		  checkEval(Array.prototype.shift.call(o) + "," + o.length, "a,0");
});

testCase(3, function () {
var o = {0: "a", length: 1}; Array.prototype.unshift.call(o, "z");
		  checkEval([o[0], o[1], o.length].join(","), "z,a,2");
});

testCase(4, function () {
checkEval((0, eval)("var o = {length: 2 ** 53 - 1};\n\t\t  try { Array.prototype.push.call(o, \"x\") } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
checkEval((0, eval)("var a = [1, 2]; Object.freeze(a);\n\t\t  try { a.push(3) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
checkEval((0, eval)("var a = [1, 2]; Object.freeze(a);\n\t\t  try { a.pop() } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(7, function () {
var a = [1, 2, 3]; checkEval(a.push(4) + "," + a.join(","), "4,1,2,3,4");
});

testCase(8, function () {
var a = [1, 2, 3]; checkEval(a.pop() + "," + a.join(","), "3,1,2");
});

testCase(9, function () {
var a = [1, 2, 3]; checkEval(a.shift() + "," + a.join(","), "1,2,3");
});

testCase(10, function () {
var a = [1, 2, 3]; checkEval(a.unshift(0) + "," + a.join(","), "4,0,1,2,3");
});

testCase(11, function () {
var a = [1, 2, 3]; a.length = 0; a.push(9); checkEval(a.join(","), "9");
});

testCase(12, function () {
checkEval(String([].pop()), "undefined");
});

testCase(13, function () {
checkEval(String([].shift()), "undefined");
});

;__ce.end(undefined);
