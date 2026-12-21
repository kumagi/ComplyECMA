/*---
description: go-quickjs TestUnicode17
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var 𮯰 = 1, a・ = 2, 𐵐 = 3, Ᲊ = 4, 𖺠 = 5; checkEval(𮯰 + a・ + 𐵐 + Ᲊ + 𖺠, "15");
});

testCase(1, function () {
var \u{2EBF0}\u30FB = 6; checkEval(\u{2EBF0}\u30FB, "6");
});

testCase(2, function () {
checkEval((0, eval)("try { eval(\"var \\u2E2F\") } catch (e) { e.name }"), "SyntaxError");
});

testCase(3, function () {
checkEval(["\u1C89".toLowerCase() === "\u1C8A", "\u1C8A".toUpperCase() === "\u1C89",
		   "\u{10D50}".toLowerCase() === "\u{10D70}", "\u{10D70}".toUpperCase() === "\u{10D50}",
		   "\uA7CB".toLowerCase() === "\u0264", "\u0264".toUpperCase() === "\uA7CB",
		   "\u{16EA0}".toLowerCase() === "\u{16EBB}",
		   "\u1C89".toLocaleLowerCase("tr") === "\u1C8A"].join(), "true,true,true,true,true,true,true,true");
});

testCase(4, function () {
checkEval(["\u1C89\u03A3".toLowerCase() === "\u1C8A\u03C2",
		   "A\u{11B60}\u03A3".toLowerCase() === "a\u{11B60}\u03C2"].join(), "true,true");
});

testCase(5, function () {
checkEval([/\u0390/iu.test("\u1FD3"), /\u1FD3/iu.test("\u0390"), /\uFB05/iu.test("\uFB06"),
		   /\u0390/i.test("\u1FD3"), /\u1C89/i.test("\u1C8A"), /\u{16EA0}/iu.test("\u{16EBB}")].join(), "true,true,true,false,true,true");
});

testCase(6, function () {
checkEval(/(?<\u2160>a)/.exec("a").groups["\u2160"], "a");
});

;__ce.end(undefined);
