/*---
description: go-quickjs TestDefineIndexPastAFixedLength
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("var a = [1, 2, 3]\n\t\t  Object.defineProperty(a, \"length\", {writable: false})\n\t\t  try { Object.defineProperty(a, 3, {value: \"x\"}) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("var a = [1, 2, 3]\n\t\t  Object.defineProperty(a, \"length\", {writable: false})\n\t\t  try { Object.defineProperties(a, {3: {value: \"x\"}}) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(2, function () {
var a = [1, 2, 3]
		  Object.defineProperty(a, "length", {writable: false})
		  Object.defineProperty(a, 1, {value: "x"})
		  checkEval(a.join(",") + "," + a.length, "1,x,3,3");
});

testCase(3, function () {
var a = [1, 2, 3]
		  Object.defineProperty(a, "length", {writable: false})
		  checkEval(String(Reflect.defineProperty(a, 5, {value: "x"})) + "," + a.length, "false,3");
});

testCase(4, function () {
var a = [1]; Object.defineProperty(a, 3, {value: "x"}); checkEval(a.length, "4");
});

;__ce.end(undefined);
