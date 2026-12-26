/*---
description: njs unit::test_40
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var g = /(?<r>(?<no>no)?(?<yes>yes)?)/.exec('yes').groups;checkEval([Object.keys(g).length,'no' in g, typeof g.no, g.yes, g.r], "3,true,undefined,yes,yes");
});

testCase(1, function () {
var s; var r = /./g; while (s = r.exec('abc')); checkEval(s, "null");
});

testCase(2, function () {
checkEval((/α/).exec('γαβγ').index, "1");
});

testCase(3, function () {
var r = /LS/i.exec(false); checkEval(r[0], "ls");
});

testCase(4, function () {
var r = (/^.+$/mg), s = 'ab\nc'; checkEval([r.exec(s), r.exec(s)], "ab,c");
});

testCase(5, function () {
var r = (/^.+$/mg); checkEval([r.global, r.multiline, r.ignoreCase, r.sticky], "true,true,false,false");
});

testCase(6, function () {
checkEval(['global', 'ignoreCase', 'multiline', 'sticky'].map(v => Object.getOwnPropertyDescriptor(RegExp.prototype, v)).every(desc => (typeof desc.get === 'function' && typeof desc.set === 'undefined')), "true");
});

testCase(7, function () {
var re = /./, re2 = /./y; re.lastIndex = 1; re2.lastIndex = 1;checkEval([re.exec('abc')[0], re2.exec('abc')[0]], "a,b");
});

testCase(8, function () {
checkEval(['global', 'ignoreCase', 'multiline'].map(v => Object.getOwnPropertyDescriptor(RegExp.prototype, v)).every(desc => (typeof desc.get === 'function' && typeof desc.set === 'undefined')), "true");
});

testCase(9, function () {
var r = /./; checkEval(r, "/./");
});

testCase(10, function () {
checkEval(/[^]+|[^]+/.test('\n| '), "true");
});

testCase(11, function () {
checkEval(/[^]+|[^][^]/.test('|aa'), "true");
});

testCase(12, function () {
checkEval(/a[]/.test('a'), "false");
});

testCase(13, function () {
checkEval(/[]a/.test('a'), "false");
});

testCase(14, function () {
checkEval(/[#[]/.test('['), "true");
});

;__ce.end(undefined);
