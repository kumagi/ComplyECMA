/*---
description: njs unit::very_long_test_under_MSAN_28
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify(Object(Symbol())), "{}");
});

testCase(1, function () {
var s = Object(Symbol()); s.test = 'test'; checkEval(JSON.stringify(s), "{\"test\":\"test\"}");
});

testCase(2, function () {
checkEval(JSON.stringify(SyntaxError('e')), "{}");
});

testCase(3, function () {
checkEval(JSON.stringify(URIError('e')), "{}");
});

testCase(4, function () {
var e = URIError('e'); e.name = 'E'; checkEval(JSON.stringify(e), "{\"name\":\"E\"}");
});

testCase(5, function () {
var e = URIError('e'); e.message = 'E'; checkEval(JSON.stringify(e), "{}");
});

testCase(6, function () {
var e = URIError('e'); e.foo = 'E'; checkEval(JSON.stringify(e), "{\"foo\":\"E\"}");
});

;__ce.end(undefined);
