/*---
description: go-quickjs TestStringPatternDispatch
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var asked = 0;
		  Object.defineProperty(BigInt.prototype, Symbol.replace, {get() { asked++; }});
		  checkEval("a1b1c".replaceAll(1n, "X") + "," + asked, "aXbXc,0");
});

testCase(1, function () {
var asked = 0;
		  Object.defineProperty(String.prototype, Symbol.replace, {get() { asked++; }});
		  checkEval("aba".replace("b", "X") + "," + asked, "aXa,0");
});

testCase(2, function () {
var o = {[Symbol.replace]: (s, r) => "from " + s};
		  checkEval("abc".replace(o, "-"), "from abc");
});

testCase(3, function () {
var o = {[Symbol.split]: s => ["from", s]};
		  checkEval("abc".split(o).join("|"), "from|abc");
});

testCase(4, function () {
var o = {[Symbol.match]: s => "m:" + s}; checkEval("abc".match(o), "m:abc");
});

testCase(5, function () {
var o = {[Symbol.match]: true, flags: "g",
		           [Symbol.replace]: () => "ok"};
		  checkEval("abc".replaceAll(o, "-"), "ok");
});

testCase(6, function () {
var r = /a/; r[Symbol.match] = false; r[Symbol.replace] = () => "ok";
		  checkEval("abc".replaceAll(r, "-"), "ok");
});

testCase(7, function () {
checkEval(["word".includes("w", 5), "word".includes("d", -1)].join(","), "false,true");
});

testCase(8, function () {
checkEval(["word".startsWith("", Infinity), "word".startsWith("w", -1)].join(","), "true,true");
});

testCase(9, function () {
checkEval(["word".endsWith("d", Infinity), "word".endsWith("", -1)].join(","), "true,true");
});

testCase(10, function () {
checkEval(["word".includes("or", 1), "word".includes("or", 2)].join(","), "true,false");
});

testCase(11, function () {
checkEval(["word".startsWith("or", 1), "word".startsWith("or", 2)].join(","), "true,false");
});

testCase(12, function () {
checkEval(["word".endsWith("or", 3), "word".endsWith("or", 4)].join(","), "true,false");
});

testCase(13, function () {
checkEval("aaa".replaceAll("a", "-"), "---");
});

testCase(14, function () {
checkEval("aaa".replaceAll("", "-"), "-a-a-a-");
});

testCase(15, function () {
checkEval("".replaceAll("", "x"), "x");
});

testCase(16, function () {
checkThrows("TypeError", function () {
"abc".replace({[Symbol.replace]: 1}, "-")
});
});

testCase(17, function () {
checkThrows("TypeError", function () {
"abc".split({[Symbol.split]: 1})
});
});

testCase(18, function () {
checkThrows("TypeError", function () {
"abc".match({[Symbol.match]: 1})
});
});

testCase(19, function () {
checkThrows("TypeError", function () {
"aaa".replaceAll(/a/, "-")
});
});

testCase(20, function () {
checkThrows("TypeError", function () {
"aaa".matchAll(/a/)
});
});

testCase(21, function () {
checkThrows("TypeError", function () {
"abc".replaceAll({[Symbol.match]: true, flags: null}, "-")
});
});

testCase(22, function () {
checkThrows("TypeError", function () {
String.prototype.replace.call(null, {get [Symbol.replace]() { throw 0; }}, "-")
});
});

testCase(23, function () {
checkThrows("TypeError", function () {
String.prototype.split.call(undefined, {get [Symbol.split]() { throw 0; }})
});
});

;__ce.end(undefined);
