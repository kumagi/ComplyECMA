/*---
description: njs unit::very_long_test_under_MSAN_13
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('ABCB'.replaceAll(/(?<b>B)/g, '|$<BB|'), "A|$<BB|C|$<BB|");
});

testCase(1, function () {
checkEval('ABC'.replace(/(?<b>B)/, '|$<BB$$|>@'), "A|@C");
});

testCase(2, function () {
var s = '(?:' + '()'.repeat(127) + '){0}(?<x>a)';checkEval(new RegExp(s).exec('a').groups.x, "a");
});

testCase(3, function () {
var s = '(?:' + '()'.repeat(383) + '){0}(?<x>a)';checkEval(new RegExp(s).exec('a').groups.x, "a");
});

testCase(4, function () {
checkEval('ABCB'.replaceAll(/(?<b>B)/g, '|$<BB$$|>@'), "A|@C|@");
});

testCase(5, function () {
checkEval('α'.repeat(8).replace(/()/g, '$`') == 'α'.repeat(44), "true");
});

testCase(6, function () {
checkEval(('β' + 'α'.repeat(33)+'β').replace(/(α+)(β+)/, (m, p1) => p1[32]), "βα");
});

testCase(7, function () {
checkEval(('β' + 'α'.repeat(33)+'β').replaceAll(/(α+)(β+)/g, (m, p1) => p1[32]), "βα");
});

testCase(8, function () {
checkEval('abc'.replace(/(z*)/g, () => '@'), "@a@b@c@");
});

testCase(9, function () {
checkEval('abc'.replaceAll(/(z*)/g, () => '@'), "@a@b@c@");
});

testCase(10, function () {
checkEval('abc'.replace(/(a*)/g, () => '@'), "@@b@c@");
});

testCase(11, function () {
checkEval('abc'.replaceAll(/(a*)/g, () => '@'), "@@b@c@");
});

testCase(12, function () {
var O = RegExp.prototype[Symbol.replace];RegExp.prototype[Symbol.replace] = function (s, rep) { return O.call(this, s, `|${rep}|`); };checkEval('ABC'.replace(/B/, '+'), "A|+|C");
});

testCase(13, function () {
var O = RegExp.prototype[Symbol.replace];RegExp.prototype[Symbol.replace] = function (s, rep) { return O.call(this, s, `|${rep}|`); };checkEval('ABC'.replaceAll(/B/g, '+'), "A|+|C");
});

testCase(14, function () {
var O = RegExp.prototype.exec;function mangled(s) { var r = O.call(this, s);                      Object.defineProperty(r, '0', {enumerable:false});                       return r; };RegExp.prototype.exec = mangled;checkEval('ABC'.replace(/(B)/, (m, p1, off, s) => `@${m}|${p1}|${off}|${s}@`), "A@B|B|1|ABC@C");
});

;__ce.end(undefined);
