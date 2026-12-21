/*---
description: go-quickjs TestTemplateJoining
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(`a${1}b`, "a1b");
});

testCase(1, function () {
checkEval(`${1}${2}${3}`, "123");
});

testCase(2, function () {
checkEval(``, "");
});

testCase(3, function () {
checkEval(`${""}${""}`, "");
});

testCase(4, function () {
checkEval(`x`, "x");
});

testCase(5, function () {
checkEval(`${undefined}|${null}|${true}`, "undefined|null|true");
});

testCase(6, function () {
checkEval(`${1.5}|${-0}|${1e21}|${NaN}|${Infinity}`, "1.5|0|1e+21|NaN|Infinity");
});

testCase(7, function () {
checkEval(`${[1,2]}|${({})}`, "1,2|[object Object]");
});

testCase(8, function () {
checkEval(`${{toString(){ return "t" }}}`, "t");
});

testCase(9, function () {
checkEval(`${Symbol.iterator.description}`, "Symbol.iterator");
});

testCase(10, function () {
checkEval(`é${"→"}`.length + "", "2");
});

testCase(11, function () {
checkEval(`${"😀"}a`.length + "", "3");
});

testCase(12, function () {
checkEval(`${"\uD83D"}${"\uDE00"}`.length + "", "2");
});

testCase(13, function () {
checkEval(`${"\uD83D"}${"\uDE00"}` === "😀", "true");
});

testCase(14, function () {
checkEval(`${"\uD800"}x`.length + "", "2");
});

testCase(15, function () {
checkEval(`${"\uD83D"}${"\uDE00"}`.codePointAt(0).toString(16), "1f600");
});

testCase(16, function () {
var log = [];
		  `${{toString(){ log.push("a"); return "" }}}${(log.push("b"), "")}`
		  checkEval(log.join(), "a,b");
});

testCase(17, function () {
var log = [];
		  `${(log.push("x"), {toString(){ log.push("y"); return "" }})}${(log.push("z"), "")}`
		  checkEval(log.join(), "x,y,z");
});

testCase(18, function () {
checkEval((0, eval)("var log = [];\n\t\t  try {\n\t\t    `${{toString(){ throw new RangeError() }}}${(log.push(\"after\"), \"\")}`\n\t\t  } catch (e) { e.constructor.name + \":\" + log.length }"), "RangeError:0");
});

testCase(19, function () {
checkEval((0, eval)("try { `${Symbol()}` } catch (e) { e.constructor.name }"), "TypeError");
});

;__ce.end(undefined);
