/*---
description: go-quickjs TestNormalizeForms
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval("Å".normalize("NFD") === "Å" ? "yes" : "no", "yes");
});

testCase(1, function () {
checkEval("Å".normalize("NFC") === "Å" ? "yes" : "no", "yes");
});

testCase(2, function () {
checkEval(["Å".normalize("NFD").length, "Å".normalize("NFC").length].join(","), "2,1");
});

testCase(3, function () {
checkEval("Å".normalize() === "Å" ? "yes" : "no", "yes");
});

testCase(4, function () {
checkEval("Å".normalize("NFC") === "Å" ? "yes" : "no", "yes");
});

testCase(5, function () {
checkEval("q̣̇".normalize("NFC") === "q̣̇" ? "yes" : "no", "yes");
});

testCase(6, function () {
checkEval("ẛ̣".normalize("NFD") === "ẛ̣" ? "yes" : "no", "yes");
});

testCase(7, function () {
checkEval("ẛ̣".normalize("NFKD") === "ṩ" ? "yes" : "no", "yes");
});

testCase(8, function () {
checkEval("ẛ̣".normalize("NFKC") === "ṩ" ? "yes" : "no", "yes");
});

testCase(9, function () {
checkEval("ﬁ".normalize("NFKC"), "fi");
});

testCase(10, function () {
checkEval("²".normalize("NFKC"), "2");
});

testCase(11, function () {
checkEval("ﬁ".normalize("NFC"), "ﬁ");
});

testCase(12, function () {
checkEval("가".normalize("NFD") === "가" ? "yes" : "no", "yes");
});

testCase(13, function () {
checkEval("가".normalize("NFC") === "가" ? "yes" : "no", "yes");
});

testCase(14, function () {
checkEval("퓛".normalize("NFD") === "퓛" ? "yes" : "no", "yes");
});

testCase(15, function () {
checkEval("퓛".normalize("NFC") === "퓛" ? "yes" : "no", "yes");
});

testCase(16, function () {
checkEval("क़".normalize("NFC") === "क़" ? "yes" : "no", "yes");
});

testCase(17, function () {
checkEval("abc".normalize("NFD"), "abc");
});

testCase(18, function () {
checkEval("".normalize(), "");
});

testCase(19, function () {
checkEval("\uD800".normalize("NFC") === "\uD800" ? "yes" : "no", "yes");
});

testCase(20, function () {
checkEval(String("a\uD800b".normalize("NFD").length), "3");
});

testCase(21, function () {
checkEval("e\uD800\u0301".normalize("NFC") === "e\uD800\u0301" ? "yes" : "no", "yes");
});

testCase(22, function () {
checkEval("e\u0301\uDC00e\u0301".normalize("NFC") === "\u00E9\uDC00\u00E9" ? "yes" : "no", "yes");
});

testCase(23, function () {
checkEval("\u{113C5}".normalize("NFD") === "\u{113C2}\u{113C2}" ? "yes" : "no", "yes");
});

testCase(24, function () {
checkEval("\u{113C2}\u{113C2}".normalize("NFC") === "\u{113C5}" ? "yes" : "no", "yes");
});

testCase(25, function () {
checkEval((0, eval)("try { \"a\".normalize(\"NFX\") } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(26, function () {
checkEval((0, eval)("try { \"a\".normalize(null) } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(27, function () {
checkEval(String(String.prototype.normalize.length), "0");
});

testCase(28, function () {
checkEval(String("ö".localeCompare("ö")), "0");
});

testCase(29, function () {
checkEval(String("a".localeCompare("a")), "0");
});

testCase(30, function () {
checkEval(String("a".localeCompare("b") < 0), "true");
});

;__ce.end(undefined);
