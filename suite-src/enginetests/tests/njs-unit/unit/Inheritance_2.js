/*---
description: njs unit::Inheritance_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var n = { toString: function() { return 'a' } };var o = { a: 5 }; checkEval(o[n], "5");
});

testCase(1, function () {
var n = { valueOf: function() { return 'a' } };var o = { a: 5, '[object Object]': 7 }; checkEval(o[n], "7");
});

testCase(2, function () {
var o = {}; o.new = 'OK'; checkEval(o.new, "OK");
});

testCase(3, function () {
var o = { new: 'OK'}; checkEval(o.new, "OK");
});

;__ce.end(undefined);
