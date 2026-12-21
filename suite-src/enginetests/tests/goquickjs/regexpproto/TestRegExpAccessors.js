/*---
description: go-quickjs TestRegExpAccessors
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(/ab/gi.flags, "gi");
});

testCase(1, function () {
checkEval(/ab/dgimsuy.flags, "dgimsuy");
});

testCase(2, function () {
checkEval(/ab/v.flags, "v");
});

testCase(3, function () {
checkEval([/a/v.unicodeSets, /a/v.unicode, /a/u.unicode].join(","), "true,false,true");
});

testCase(4, function () {
checkEval(Object.getOwnPropertyDescriptor(RegExp.prototype, "flags").get.call(
		    {hasIndices: 1, global: 0, ignoreCase: 1, sticky: true}), "diy");
});

testCase(5, function () {
checkEval(RegExp.prototype.toString.call({source: "x", flags: "g"}), "/x/g");
});

testCase(6, function () {
checkEval(RegExp.prototype.flags, "");
});

testCase(7, function () {
checkEval(String(RegExp.prototype.source), "(?:)");
});

testCase(8, function () {
checkEval(String(RegExp.prototype.global), "undefined");
});

testCase(9, function () {
checkEval(String(RegExp.prototype), "/(?:)/");
});

testCase(10, function () {
checkEval(new RegExp("/").source, "\\/");
});

testCase(11, function () {
checkEval(String(new RegExp("/")), "/\\//");
});

testCase(12, function () {
checkEval(new RegExp("a/b").source, "a\\/b");
});

testCase(13, function () {
checkEval(String(new RegExp("\n")), "/\\n/");
});

testCase(14, function () {
checkEval(new RegExp("\\/").source, "\\/");
});

testCase(15, function () {
checkEval(String(eval(String(new RegExp("/"))).test("/")), "true");
});

testCase(16, function () {
checkEval(String(new RegExp("")), "/(?:)/");
});

testCase(17, function () {
checkThrows("TypeError", function () {
RegExp.prototype.source.call ? 0 : Object.getOwnPropertyDescriptor(
		   RegExp.prototype, "source").get.call({})
});
});

testCase(18, function () {
checkThrows("TypeError", function () {
Object.getOwnPropertyDescriptor(RegExp.prototype, "global").get.call({})
});
});

testCase(19, function () {
checkThrows("TypeError", function () {
RegExp.prototype.toString.call(1)
});
});

;__ce.end(undefined);
