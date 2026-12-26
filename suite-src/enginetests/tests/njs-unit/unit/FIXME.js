/*---
description: njs unit::FIXME
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(/абв/i.test('АБВ'), "true");
});

testCase(1, function () {
var re = /<(?<key>[\w\-\.\:]+)>(?<body>.*?)<\/\1>/g;checkEval(['<A>XXX</A>', '<A>XX</B>'].map(s=>re.test(s)), "true,false");
});

testCase(2, function () {
checkEval(/\x80/.test('\u0080'), "true");
});

testCase(3, function () {
checkEval(/α/.test('\u03B1'), "true");
});

testCase(4, function () {
checkEval(/[A-Za-z]/.test('S'), "true");
});

testCase(5, function () {
checkEval(/[A-Za-z]/.test('ø'), "false");
});

testCase(6, function () {
var r = /abc/y; r.test('abc'); checkEval(r.lastIndex, "3");
});

testCase(7, function () {
checkEval(/\d/.exec('123'), "1");
});

testCase(8, function () {
checkEval(/\d/.exec(123), "1");
});

testCase(9, function () {
checkEval(/undef/.exec(), "undef");
});

testCase(10, function () {
var s = { toString: function() { return 123 } };checkEval(/\d/.exec(s), "1");
});

testCase(11, function () {
var a = /^$/.exec(''); checkEval(a.length +' '+ a, "1 ");
});

testCase(12, function () {
var r = /3/g; checkEval(r.exec('123') +' '+ r.exec('3'), "3 null");
});

testCase(13, function () {
var r = /бв/ig;var a = r.exec('АБВ');checkEval(r.lastIndex +' '+ a +' '+ r.source +' '+ r.source.length +' '+ r, "3 БВ бв 2 /бв/gi");
});

testCase(14, function () {
var descs = Object.getOwnPropertyDescriptors(RegExp('a'));checkEval(Object.keys(descs), "lastIndex");
});

;__ce.end(undefined);
