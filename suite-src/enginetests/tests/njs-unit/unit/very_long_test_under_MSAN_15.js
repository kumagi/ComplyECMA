/*---
description: njs unit::very_long_test_under_MSAN_15
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var cnt = 0;var a = [];a[2] = {toString() {a[2**20] = 1; return 'X';}}; a[4] = 'Y';a[99] = 'Z';a[100] = '*';a[200] = '!';var re = /b/g;re.exec = () => {if (cnt++ > 1) return null; return a};checkEval('abc'.replaceAll(re, '@$1|$2|$3|$4|$99|$100|@'), "@|X||Y|Z|0|@");
});

testCase(1, function () {
var n = 0, s = 'αβγ';var re = {global: false, flags: '', exec: () =>  n++ ? null : {0: 'y'.repeat(100), index: 0}};checkEval(RegExp.prototype[Symbol.replace].call(re, s, "[$']"), "[]");
});

testCase(2, function () {
var n = 0, s = 'αβγδε';var re = {global: false, flags: '', exec: () =>  n++ ? null : {0: 'y'.repeat(1000), index: 2}};checkEval(RegExp.prototype[Symbol.replace].call(re, s, "<$'>"), "αβ<>");
});

testCase(3, function () {
var n = 0, s = 'αβγ';var re = {global: false, flags: '', exec: () =>  n++ ? null : {0: 'y', index: 0}};checkEval(RegExp.prototype[Symbol.replace].call(re, s, ''), "βγ");
});

testCase(4, function () {
var n = 0, s = 'αβγ';var re = {global: false, flags: '', exec: () =>  n++ ? null : {0: 'y', index: 1e9}};checkEval(RegExp.prototype[Symbol.replace].call(re, s, '[$`]'), "αβγ[αβγ]");
});

testCase(5, function () {
var n = 0, s = 'αβγδ';var re = {global: false, flags: '', exec: () =>  n++ ? null : {0: 'αβ', index: 1}};checkEval(RegExp.prototype[Symbol.replace].call(re, s, "[$&|$`|$']"), "α[αβ|α|δ]δ");
});

testCase(6, function () {
var n = 0, s = 'αβγδεζ';var a = [{0: 'y', index: 5}, {0: 'y', index: 0}];var re = {global: true, flags: 'g',          exec: () => n < a.length ? a[n++] : null};checkEval(RegExp.prototype[Symbol.replace].call(re, s, '<$&>'), "αβγδε<y>");
});

testCase(7, function () {
var n = 0;var a = [{0: 'yyyy', index: 0}, {0: 'z', index: 3}];var re = {global: true, flags: 'g',          exec: () => n < a.length ? a[n++] : null};checkEval(RegExp.prototype[Symbol.replace].call(re, 'abc', '[1]'), "[1]");
});

testCase(8, function () {
var n = 0;var re = {global: false, flags: '', exec: () =>  n++ ? null : {0: 'yyyyyyyyy', index: 1}};checkEval(RegExp.prototype[Symbol.replace].call(re, 'abcdef',                                      "[$&|$`|$']"), "a[yyyyyyyyy|a|]");
});

testCase(9, function () {
var a = [];Object.defineProperty(a, 32768, {});var re = /any_regexp/;re.exec = function () {    return a;};checkEval('any_string'.replace(re), "undefinedg");
});

testCase(10, function () {
var cnt = 0;var a = [];Object.defineProperty(a, 32768, {});var re = /any_regexp/g;re.exec = function () {    if (cnt++ > 1) return null;    return a;};checkEval('any_string'.replace(re), "undefinedg");
});

testCase(11, function () {
checkThrows("TypeError", function () {
var r = /h/g;Object.defineProperty(r,'flags',{value: ''});''.replaceAll(r,'');
});
});

testCase(12, function () {
checkEval(/=/, "/=/");
});

testCase(13, function () {
checkThrows("SyntaxError", "/[");
});

testCase(14, function () {
checkThrows("SyntaxError", "/[][a");
});

;__ce.end(undefined);
