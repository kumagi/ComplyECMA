/*---
description: njs unit::very_long_test_under_MSAN_11
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var r = /./; r.exec = () => globalThis;checkEval(r[Symbol.replace]('', '') === '', "true");
});

testCase(1, function () {
var exec = RegExp.prototype.exec, saved;var r = /a/; r.exec = function(s) {  saved = exec.call(this, s); return saved; };r[Symbol.replace]('a', 'b'); checkEval(saved[0], "a");
});

testCase(2, function () {
var exec = RegExp.prototype.exec, saved;RegExp.prototype.exec = function(s) {  saved = exec.call(this, s); return saved; };'a'.split(/a/); checkEval(saved[0], "a");
});

testCase(3, function () {
checkEval('α'.replace(/(h*)/g, '$1βγ'), "βγαβγ");
});

testCase(4, function () {
checkEval('α'.replaceAll(/(h*)/g, '$1βγ'), "βγαβγ");
});

testCase(5, function () {
checkEval('αg'.replace(/(h*)/g, '$1βγ'), "βγαβγgβγ");
});

testCase(6, function () {
checkEval('αg'.replaceAll(/(h*)/g, '$1βγ'), "βγαβγgβγ");
});

testCase(7, function () {
checkEval('αg'.replace(/(α*)/g, '$1βγ'), "αβγβγgβγ");
});

testCase(8, function () {
checkEval('αg'.replaceAll(/(α*)/g, '$1βγ'), "αβγβγgβγ");
});

testCase(9, function () {
checkEval('αg'.replace(/(h*)/g, 'fg$1βγ'), "fgβγαfgβγgfgβγ");
});

testCase(10, function () {
checkEval('αg'.replaceAll(/(h*)/g, 'fg$1βγ'), "fgβγαfgβγgfgβγ");
});

testCase(11, function () {
checkEval('αgβfγ'.replace(/(gβ)/g, 'n$1i'), "αngβifγ");
});

testCase(12, function () {
checkEval('αgβfγ'.replaceAll(/(gβ)/g, 'n$1i'), "αngβifγ");
});

testCase(13, function () {
checkEval('abc'.replace(/b/g, '|$&|'), "a|b|c");
});

testCase(14, function () {
checkEval('abc'.replaceAll(/b/g, '|$&|'), "a|b|c");
});

;__ce.end(undefined);
