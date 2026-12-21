/*---
description: go-quickjs TestIgnoreCaseComparisons
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([/\u212a/i.test("k"), /\u212a/i.test("K"), /\u212a/u.test("k"),
		   /\u212a/iu.test("k"), /\u212a/iu.test("K")].join(","), "false,false,false,true,true");
});

testCase(1, function () {
checkEval([/\u017f/i.test("s"), /\u017f/iu.test("s"), /[\u017f]/i.test("s"),
		   /[\u017f]/iu.test("S")].join(","), "false,true,false,true");
});

testCase(2, function () {
checkEval([/\u212b/i.test("\u00e5"), /\u212b/iu.test("\u00e5")].join(","), "false,true");
});

testCase(3, function () {
checkEval([/(a)\1/i.test("aA"), /(\u017f)\1/i.test("\u017fs"),
		   /(\u017f)\1/iu.test("\u017fs")].join(","), "true,false,true");
});

testCase(4, function () {
checkEval([/k/i.test("K"), /[a-z]/i.test("A"), /\u00e5/i.test("\u00c5")].join(","), "true,true,true");
});

testCase(5, function () {
checkEval([/\w/iu.test("\u017f"), /\W/iu.test("\u017f"), /\W/u.test("\u017f"),
		   /[\W]/iu.test("\u017f")].join(","), "true,false,true,false");
});

testCase(6, function () {
checkEval([/(?i:\b)/u.test("\u017f"), /\b/u.test("\u017f"),
		   /(?i:\W)/u.test("\u212a")].join(","), "true,false,false");
});

testCase(7, function () {
checkEval([/(?i:\P{Lu})/u.test("A"), /\P{Lu}/u.test("A"), /\P{Lu}/u.test("a")].join(","), "true,false,true");
});

testCase(8, function () {
checkEval([/[^a]/i.test("A"), /[^a]/i.test("b")].join(","), "false,true");
});

testCase(9, function () {
checkEval([/\D/.test("5"), /\D/.test("x"), /\S/.test(" "), /\S/.test("x")].join(","), "false,true,false,true");
});

;__ce.end(undefined);
