/*---
description: go-quickjs TestMatchPiecesComeFromTheSubject
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(/(\w+)@(\w+)/.exec("a-someone@example-b").slice(0, 3).join("|"), "someone@example|someone|example");
});

testCase(1, function () {
checkEval(/(\w+)@(\w+)/.exec("a-someone@example-b").index + "", "2");
});

testCase(2, function () {
checkEval(/x(y)?z/.exec("xz").map(v => String(v)).join(), "xz,undefined");
});

testCase(3, function () {
checkEval(/(é+)(→)/.exec("aééé→b").slice(0, 3).join("|"), "ééé→|ééé|→");
});

testCase(4, function () {
checkEval(/(é+)(→)/.exec("aééé→b").index + "", "1");
});

testCase(5, function () {
checkEval("aéb".match(/./g).join(), "a,é,b");
});

testCase(6, function () {
checkEval("😀x".match(/./gu).join(), "\ud83d\ude00,x");
});

testCase(7, function () {
checkEval("😀".match(/./g).length + "", "2");
});

testCase(8, function () {
checkEval("😀".match(/./g)[0].charCodeAt(0).toString(16), "d83d");
});

testCase(9, function () {
checkEval("😀".match(/./g).join("") === "😀", "true");
});

testCase(10, function () {
checkEval(/(.)(.)/.exec("😀")[1].charCodeAt(0).toString(16), "d83d");
});

testCase(11, function () {
checkEval(/(.)(.)/.exec("😀")[2].charCodeAt(0).toString(16), "de00");
});

testCase(12, function () {
checkEval("a\uD800b".match(/./g)[1].charCodeAt(0).toString(16), "d800");
});

testCase(13, function () {
checkEval("a\uD800b".match(/./g)[1].length + "", "1");
});

testCase(14, function () {
checkEval("a1b2c".split(/\d/).join("|"), "a|b|c");
});

testCase(15, function () {
checkEval("é1é2é".split(/\d/).join("|"), "é|é|é");
});

testCase(16, function () {
checkEval("😀1😀".split(/\d/).map(s => s.length).join(), "2,2");
});

testCase(17, function () {
checkEval("a\uD800b1c".split(/\d/)[0].length + "", "3");
});

testCase(18, function () {
checkEval("x".split(/(y)?/).map(v => String(v)).join(), "x");
});

testCase(19, function () {
checkEval("a1b".replace(/\d/, m => "[" + m + "]"), "a[1]b");
});

testCase(20, function () {
checkEval("éXé".replace(/X/, m => m.length + ""), "é1é");
});

;__ce.end(undefined);
