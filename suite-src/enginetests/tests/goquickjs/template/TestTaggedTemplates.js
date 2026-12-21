/*---
description: go-quickjs TestTaggedTemplates
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function t(s, ...v) { return JSON.stringify([[...s], s.raw, v]); }
	checkEval(t`hi`, "[[\"hi\"],[\"hi\"],[]]");
});

testCase(1, function () {
function t(s, ...v) { return JSON.stringify([[...s], s.raw, v]); }
	checkEval(t`a${1}b`, "[[\"a\",\"b\"],[\"a\",\"b\"],[1]]");
});

testCase(2, function () {
function t(s, ...v) { return JSON.stringify([[...s], s.raw, v]); }
	checkEval(t`${1}`, "[[\"\",\"\"],[\"\",\"\"],[1]]");
});

testCase(3, function () {
function t(s, ...v) { return JSON.stringify([[...s], s.raw, v]); }
	checkEval(t``, "[[\"\"],[\"\"],[]]");
});

testCase(4, function () {
function t(s) { return s.raw[0] + '|' + s[0]; } checkEval(t`a\nb`, "a\\nb|a\nb");
});

testCase(5, function () {
checkEval(String.raw`a\nb`, "a\\nb");
});

testCase(6, function () {
checkEval(String.raw`\u{`, "\\u{");
});

testCase(7, function () {
function t(s) { return String(s[0]) + '|' + s.raw[0]; } checkEval(t`\u{`, "undefined|\\u{");
});

testCase(8, function () {
function t(s) { return String(s[0]); } checkEval(t`\01`, "undefined");
});

testCase(9, function () {
var o = {n: 'O', t(s) { return this.n + s[0]; }}; checkEval(o.t`x`, "Ox");
});

testCase(10, function () {
var o = {n: 'O', t(s) { return this.n + s[0]; }}; checkEval(o['t']`x`, "Ox");
});

testCase(11, function () {
class C { static m(s) { return this.name + s[0]; } } checkEval(C.m`x`, "Cx");
});

testCase(13, function () {
var seen = []; function t(s) { seen.push(s); return s; }
		  function f() { return t`x`; }
		  f(); f(); checkEval(String(seen[0] === seen[1]), "true");
});

testCase(14, function () {
var seen = []; function t(s) { seen.push(s); }
		  t`x`; t`x`; checkEval(String(seen[0] === seen[1]), "false");
});

testCase(15, function () {
function t(s) { return [Object.isFrozen(s), Object.isFrozen(s.raw)].join(","); }
		  checkEval(t`x`, "true,true");
});

testCase(16, function () {
function t(s) { "use strict"; try { s[0] = "y"; } catch (e) { return "threw"; }
		    return s[0]; } checkEval(t`x`, "threw");
});

testCase(17, function () {
function t(s) { return s[0]; } checkEval((t)`x`, "x");
});

testCase(18, function () {
function f() { return (s) => s[0]; } checkEval(f()`x`, "x");
});

testCase(19, function () {
function t(s) { return s[0]; } var a = [t]; checkEval(a[0]`x`, "x");
});

testCase(20, function () {
function t(s, v) { return s[0] + v; } checkEval(t`a${`b${1}`}`, "ab1");
});

testCase(21, function () {
function t(s) { return () => s[0]; } checkEval(t`x`(), "x");
});

testCase(22, function () {
function t(s) { return { m: () => s[0] }; } checkEval(t`x`.m(), "x");
});

testCase(23, function () {
checkThrows("TypeError", function () {
undefined`x`
});
});

testCase(24, function () {
checkThrows("TypeError", function () {
null`x`
});
});

testCase(25, function () {
checkThrows("TypeError", function () {
({})`x`
});
});

testCase(26, function () {
checkThrows("SyntaxError", "`\\u{`");
});

;__ce.end(undefined);
