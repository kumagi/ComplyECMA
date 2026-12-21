/*---
description: go-quickjs TestSearchMethodsRefuseARegExp
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { \"\".includes(/a/); \"ok\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("try { \"\".startsWith(/a/); \"ok\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(2, function () {
checkEval((0, eval)("try { \"\".endsWith(/a/); \"ok\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
checkEval((0, eval)("var o = {}\n\t\t  o[Symbol.match] = true\n\t\t  o.toString = function () { return \"x\" }\n\t\t  try { \"x\".includes(o); \"ok\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(4, function () {
checkEval((0, eval)("var re = /./\n\t\t  Object.defineProperty(re, Symbol.match, {get: function () { throw new RangeError() }})\n\t\t  try { \"\".includes(re); \"ok\" } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(5, function () {
var re = /b/; re[Symbol.match] = false
		  checkEval(String("a/b/c".includes(re)), "true");
});

testCase(6, function () {
checkEval(String("a/b/".indexOf(/b/)), "1");
});

testCase(7, function () {
checkEval([("abc".includes("b")), "abc".startsWith("a"),
		  "abc".endsWith("c")].join(), "true,true,true");
});

;__ce.end(undefined);
