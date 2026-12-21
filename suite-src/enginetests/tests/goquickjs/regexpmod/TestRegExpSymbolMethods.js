/*---
description: go-quickjs TestRegExpSymbolMethods
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(typeof RegExp.prototype[Symbol.match], "function");
});

testCase(1, function () {
checkEval(typeof RegExp.prototype[Symbol.matchAll], "function");
});

testCase(2, function () {
checkEval(typeof RegExp.prototype[Symbol.replace], "function");
});

testCase(3, function () {
checkEval(typeof RegExp.prototype[Symbol.search], "function");
});

testCase(4, function () {
checkEval(typeof RegExp.prototype[Symbol.split], "function");
});

testCase(5, function () {
var o = {[Symbol.replace](s, r) { return "custom:" + s + ":" + r; }};
		  checkEval("abc".replace(o, "X"), "custom:abc:X");
});

testCase(6, function () {
var o = {[Symbol.match](s) { return ["m:" + s]; }}; checkEval("abc".match(o)[0], "m:abc");
});

testCase(7, function () {
var o = {[Symbol.split]() { return ["a", "b"]; }}; checkEval("xyz".split(o).join("-"), "a-b");
});

testCase(8, function () {
var o = {[Symbol.search]() { return 42; }}; checkEval(String("abc".search(o)), "42");
});

testCase(9, function () {
var o = {[Symbol.matchAll]() { return [1, 2][Symbol.iterator](); }};
		  checkEval([..."x".matchAll(o)].join(","), "1,2");
});

testCase(10, function () {
class R extends RegExp { [Symbol.replace]() { return "sub"; } }
		  checkEval("x".replace(new R("x"), "y"), "sub");
});

testCase(11, function () {
checkEval("abc".replace(/b/, "X"), "aXc");
});

testCase(12, function () {
checkEval("aXbXc".replace(/x/gi, "-"), "a-b-c");
});

testCase(13, function () {
checkEval("abc".replace("b", "Y"), "aYc");
});

testCase(14, function () {
checkEval("aaa".replaceAll("a", "b"), "bbb");
});

testCase(15, function () {
checkEval("a1b2".split(/\d/).join("-"), "a-b-");
});

testCase(16, function () {
checkEval("a,b".split(",").join("-"), "a-b");
});

testCase(17, function () {
checkEval("abc".match(/(b)(c)/).slice(1).join(","), "b,c");
});

testCase(18, function () {
checkEval([..."a1b2".matchAll(/\d/g)].map(m => m[0]).join(","), "1,2");
});

testCase(19, function () {
checkEval("abc".replace(/b/, m => m.toUpperCase()), "aBc");
});

testCase(20, function () {
checkEval("abc".replace(/(b)/, "[$1]"), "a[b]c");
});

testCase(21, function () {
checkThrows("TypeError", function () {
"a".replaceAll(/a/, "b")
});
});

testCase(22, function () {
checkThrows("TypeError", function () {
"a".matchAll(/a/)
});
});

;__ce.end(undefined);
