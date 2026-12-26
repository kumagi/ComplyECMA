/*---
description: njs unit::test_39
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(2, function () {
checkEval(String.fromCodePoint(0xD83D).length, "1");
});

testCase(7, function () {
checkEval(String.fromCharCode(2**53 + 10), "\n");
});

testCase(8, function () {
checkThrows("RangeError", function () {
String.fromCodePoint(1114111 + 1)
});
});

testCase(9, function () {
checkEval(String.fromCharCode(65, 90) + String.fromCodePoint(65, 90), "AZAZ");
});

testCase(10, function () {
checkEval(String.fromCharCode(945, 946, 947) + String.fromCodePoint(945, 946, 947), "αβγαβγ");
});

testCase(11, function () {
var r = /Стоп/ig;var a = r.exec('АБВДЕЁЖЗИКЛМНОПРСТУФХЦЧШЩЬЫЪЭЮЯСТОП');checkEval(r.lastIndex +' '+ a +' '+ r.source +' '+ r, "35 СТОП Стоп /Стоп/gi");
});

testCase(12, function () {
var r = /quick\s(brown).+?(jumps)/ig;var a = r.exec('The Quick Brown Fox Jumps Over The Lazy Dog');checkEval(a[0] +' '+ a[1] +' '+ a[2] +' '+ a[3] +' '+ a.index +' '+ r.lastIndex +' '+ a.input, "Quick Brown Fox Jumps Brown Jumps undefined 4 25 The Quick Brown Fox Jumps Over The Lazy Dog");
});

testCase(13, function () {
var r = /a/.exec('a'); checkEval(['groups' in r, typeof r.groups], "true,undefined");
});

testCase(14, function () {
var r = /(?<m>[0-9]{2})\/(?<d>[0-9]{2})\/(?<y>[0-9]{4})/;var g = r.exec('12/31/1986').groups;checkEval(g.d + '.' + g.m + '.' + g.y, "31.12.1986");
});

;__ce.end(undefined);
