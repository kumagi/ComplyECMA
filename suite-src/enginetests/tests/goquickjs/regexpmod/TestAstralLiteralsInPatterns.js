/*---
description: go-quickjs TestAstralLiteralsInPatterns
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(/𠮷/.test("𠮷")), "true");
});

testCase(1, function () {
checkEval(String(/𠮷/u.test("𠮷")), "true");
});

testCase(2, function () {
checkEval("𠮷a𠮷b𠮷".replace(/𠮷/g, "-"), "-a-b-");
});

testCase(3, function () {
checkEval("𠮷a𠮷b𠮷".replace(/𠮷/gu, "-"), "-a-b-");
});

testCase(4, function () {
checkEval(String("𠮷a𠮷b𠮷".search(/𠮷/)), "0");
});

testCase(5, function () {
checkEval(String("𠮷a𠮷".match(/𠮷/g).length), "2");
});

testCase(6, function () {
checkEval(String([..."𠮷a𠮷".matchAll(/𠮷/g)].length), "2");
});

testCase(7, function () {
checkEval(String(/[𠮷]/u.test("𠮷")), "true");
});

testCase(8, function () {
var re = /𠮷+/;
		  checkEval([re.test("𠮷"), re.test("𠮷\uDFB7"), re.test("\uD842")].join(","), "true,true,false");
});

testCase(9, function () {
var re = /𠮷+/u;
		  checkEval([re.test("𠮷"), re.test("𠮷𠮷")].join(","), "true,true");
});

testCase(10, function () {
var re = /𠮷/; checkEval([re.source.length, re.source.charCodeAt(0).toString(16)].join(","), "2,d842");
});

testCase(11, function () {
checkEval(String(/(?<𠮷>a)/.exec("a").groups.𠮷), "a");
});

;__ce.end(undefined);
