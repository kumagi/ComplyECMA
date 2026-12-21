/*---
description: go-quickjs TestRegExpLookbehind
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify("abcdef".match(/(?<=(c))def/)), "[\"def\",\"c\"]");
});

testCase(1, function () {
checkEval(JSON.stringify("abcdef".match(/(?<=(\w{2}))def/)), "[\"def\",\"bc\"]");
});

testCase(2, function () {
checkEval(JSON.stringify("abcdef".match(/(?<=(\w(\w)))def/)), "[\"def\",\"bc\",\"c\"]");
});

testCase(3, function () {
checkEval(JSON.stringify("abcdef".match(/(?<=(\w){3})def/)), "[\"def\",\"a\"]");
});

testCase(4, function () {
checkEval(JSON.stringify("abcdef".match(/(?<=(bc)|(cd))./)), "[\"d\",\"bc\",null]");
});

testCase(5, function () {
checkEval(JSON.stringify("abcdef".match(/(?<=([ab]{1,2})\D|(abc))\w/)), "[\"c\",\"a\",null]");
});

testCase(6, function () {
checkEval(JSON.stringify("abcdef".match(/\D(?<=([ab]+))(\w)/)), "[\"ab\",\"a\",\"b\"]");
});

testCase(7, function () {
checkEval(JSON.stringify("abcdef".match(/(?<=b|c)\w/g)), "[\"c\",\"d\"]");
});

testCase(8, function () {
checkEval(JSON.stringify("abcdef".match(/(?<=[b-e])\w{2}/g)), "[\"cd\",\"ef\"]");
});

testCase(9, function () {
checkEval(JSON.stringify("abcdef".match(/(?<!(^|[ab]))\w{2}/)), "[\"de\",null]");
});

testCase(10, function () {
checkEval(JSON.stringify("abbbbbbc".match(/(?<=(b+))c/)), "[\"c\",\"bbbbbb\"]");
});

testCase(11, function () {
checkEval(JSON.stringify("abbbbbbc".match(/(?<=(b+?))c/)), "[\"c\",\"b\"]");
});

testCase(12, function () {
checkEval(JSON.stringify("abcdef".match(/(?<=(?=c)cd)ef/)), "[\"ef\"]");
});

testCase(13, function () {
checkEval(JSON.stringify("abab".match(/(?<=(ab)\1)$/)), "[\"\",\"ab\"]");
});

;__ce.end(undefined);
