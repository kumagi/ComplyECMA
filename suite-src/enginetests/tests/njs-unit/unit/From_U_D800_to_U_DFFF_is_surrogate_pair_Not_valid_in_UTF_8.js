/*---
description: njs unit::From_U_D800_to_U_DFFF_is_surrogate_pair_Not_valid_in_UTF_8
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function() {    var n;    for (n = 0; n <= 1114111; n++) {        if ((n < 0xD800 || n > 0xDFFF) && String.fromCodePoint(n).codePointAt(0) !== n)            return n;    }    return -1})(), "-1");
});

testCase(1, function () {
var a = 'abcdef'; function f(a) {return a.slice(a.indexOf('cd')) } checkEval(f(a), "cdef");
});

testCase(2, function () {
var a = 'abcdef'; checkEval(a.slice(a.indexOf('cd')), "cdef");
});

testCase(3, function () {
checkEval('abcdef'.indexOf('de', 2), "3");
});

testCase(4, function () {
checkEval('абвгдеёжзийклмнопрстуфхцчшщъыьэюя'.indexOf('лмно', 10), "12");
});

testCase(5, function () {
checkEval('abcdef'.indexOf('a', 10), "-1");
});

testCase(6, function () {
checkEval('abcdef'.indexOf('q', 0), "-1");
});

testCase(7, function () {
checkEval('abcdef'.indexOf('', 10), "6");
});

testCase(8, function () {
checkEval('abcdef'.indexOf('', 3), "3");
});

testCase(9, function () {
checkEval('12345'.indexOf(), "-1");
});

testCase(10, function () {
checkEval(''.indexOf(''), "0");
});

testCase(11, function () {
checkEval('12345'.indexOf(45, '0'), "3");
});

testCase(12, function () {
checkEval('12'.indexOf('12345'), "-1");
});

testCase(13, function () {
checkEval(''.indexOf.call(12345, 45, '0'), "3");
});

testCase(14, function () {
var r = new String('undefined').indexOf(x); var x; checkEval(r, "0");
});

;__ce.end(undefined);
