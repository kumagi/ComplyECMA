/*---
description: go-quickjs TestRegExpSymbolMethodProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var rx = /x/; rx.exec = () => null; checkEval("abc".replace(rx, "-"), "abc");
});

testCase(1, function () {
var rx = /./; var n = 0;
		  rx.exec = () => n++ ? null : Object.assign(["b"], {index: 1});
		  checkEval("abc".replace(rx, "-"), "a-c");
});

testCase(2, function () {
var rx = /./g; var n = 0;
		  rx.exec = () => n++ ? null : Object.assign(["b"], {index: 1});
		  checkEval("abc".match(rx).join(","), "b");
});

testCase(3, function () {
var rx = /x/; rx.exec = () => null; checkEval(String("abc".search(rx)), "-1");
});

testCase(4, function () {
var rx = /a/; rx.exec = () => ({0: "zz", index: 0, length: 1});
		  checkEval("abc".replace(rx, "-"), "-c");
});

testCase(5, function () {
var rx = /a/; rx.exec = () => ({0: "x", index: 99, length: 1});
		  checkEval("abc".replace(rx, "-"), "abc-");
});

testCase(6, function () {
var rx = /a/; rx.exec = () => ({0: "x", index: -5, length: 1});
		  checkEval("abc".replace(rx, "-"), "-bc");
});

testCase(7, function () {
var rx = /a/; rx.exec = () => ({0: "b", index: 1, length: 1, groups: {g: "G"}});
		  checkEval("abc".replace(rx, "[$<g>]"), "a[G]c");
});

testCase(8, function () {
var rx = /a/; rx.exec = () => ({0: "b", index: 1, length: 1});
		  checkEval("abc".replace(rx, "[$<g>]"), "a[$<g>]c");
});

testCase(9, function () {
var rx = /a/; rx.exec = () => ({0: "b", 1: 42, index: 1, length: 2});
		  checkEval("abc".replace(rx, "[$1]"), "a[42]c");
});

testCase(10, function () {
var rx = /a/; var n = 0;
		  Object.defineProperty(rx, "flags", {get: () => "g"});
		  rx.exec = () => n < 3 ? {0: "a", index: n++, length: 1} : null;
		  checkEval("aaa".replace(rx, "-"), "---");
});

testCase(11, function () {
var rx = /a/g;
		  Object.defineProperty(rx, "flags", {get: () => ""});
		  checkEval("aaa".replace(rx, "-"), "-aa");
});

testCase(12, function () {
var r = /a/g; r.lastIndex = 2; checkEval("aaa".search(r) + "," + r.lastIndex, "0,2");
});

testCase(13, function () {
checkEval("abc".replace(/b/, "-"), "a-c");
});

testCase(14, function () {
checkEval("aaa".replace(/a/g, "-"), "---");
});

testCase(15, function () {
checkEval("abc".replace(/(b)/, "[$1]"), "a[b]c");
});

testCase(16, function () {
checkEval("abc".replace(/(?<g>b)/, "[$<g>]"), "a[b]c");
});

testCase(17, function () {
checkEval("abc".replace(/b/, "$`|$'"), "aa|cc");
});

testCase(18, function () {
checkEval("a1b2".replace(/\d/g, (m, i) => i), "a1b3");
});

testCase(19, function () {
checkEval("aaa".match(/a/g).join(","), "a,a,a");
});

testCase(20, function () {
checkEval(String("abc".match(/z/g)), "null");
});

testCase(21, function () {
checkEval("a1b2c".split(/(\d)/).join("|"), "a|1|b|2|c");
});

testCase(22, function () {
checkEval("ab".split(/(?:)/).join("-"), "a-b");
});

testCase(23, function () {
checkEval(String("😀x".split(/(?:)/u).length), "2");
});

testCase(24, function () {
checkEval([..."a1b2".matchAll(/\d/g)].map(m => m[0] + "@" + m.index).join(","), "1@1,2@3");
});

testCase(25, function () {
checkEval(Object.prototype.toString.call("a".matchAll(/a/g)), "[object RegExp String Iterator]");
});

testCase(26, function () {
checkThrows("TypeError", function () {
var rx = /a/; rx.exec = () => 1; "abc".replace(rx, "-")
});
});

testCase(27, function () {
checkThrows("TypeError", function () {
var rx = /a/; rx.exec = () => "x"; "abc".match(rx)
});
});

testCase(28, function () {
checkThrows("TypeError", function () {
RegExp.prototype[Symbol.replace].call(1, "abc", "-")
});
});

testCase(29, function () {
checkThrows("TypeError", function () {
RegExp.prototype[Symbol.match].call(1, "abc")
});
});

testCase(30, function () {
checkThrows("TypeError", function () {
RegExp.prototype[Symbol.split].call(1, "abc")
});
});

testCase(31, function () {
checkThrows("TypeError", function () {
var rx = /a/g; Object.defineProperty(rx, "lastIndex", {value: 0, writable: false});
		 "aaa".replace(rx, "-")
});
});

;__ce.end(undefined);
