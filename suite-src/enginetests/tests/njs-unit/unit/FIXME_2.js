/*---
description: njs unit::FIXME_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var props = Object.getOwnPropertyDescriptor(RegExp('a'), 'lastIndex');checkEval(props.writable && !props.enumerable && !props.configurable, "true");
});

testCase(1, function () {
var re = /a/; checkEval(re.lastIndex, "0");
});

testCase(2, function () {
var re = /aα/g; re.exec('aα'.repeat(32)); checkEval(re.lastIndex, "2");
});

testCase(3, function () {
var re = new RegExp('α'.repeat(33), 'g'); re.exec('α'.repeat(33)); checkEval(re.lastIndex, "33");
});

testCase(4, function () {
var re = new RegExp('α'.repeat(33), 'g'); re.exec('α'.repeat(33)); re.lastIndex = 67; checkEval(re.lastIndex, "67");
});

testCase(5, function () {
var re = /a/; re.lastIndex = 4; checkEval(Object.create(re).lastIndex, "4");
});

testCase(6, function () {
var re = /a/g; re.lastIndex = {valueOf(){throw 'Oops'}}; checkEval(typeof re.lastIndex, "object");
});

testCase(8, function () {
var re = /a/; Object.defineProperty(re, 'lastIndex', {value:'qq'}); checkEval(re.lastIndex, "qq");
});

testCase(9, function () {
var re = /a/; re.lastIndex = 'qq'; checkEval(Object.create(re).lastIndex, "qq");
});

testCase(10, function () {
var re = /(?:ab|cd)\d?/g; re.lastIndex=-1; re.test('aacd22 '); checkEval(re.lastIndex, "5");
});

testCase(11, function () {
var re = /(?:ab|cd)\d?/g; re.lastIndex=-1; re.test('@@'); checkEval(re.lastIndex, "0");
});

;__ce.end(undefined);
