/*---
description: otto global::Test_encodeURI
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("URIError", function () {
encodeURI(String.fromCharCode("0xDC00"))
});
});

testCase(1, function () {
encodeURI("http://example.com/ Nothing happens.")
;
checkEval(encodeURI("http://example.com/ _^#")
, "http://example.com/%20_%5E#");
checkEval(encodeURI(String.fromCharCode("0xE000")), "%EE%80%80");
checkEval(encodeURI(String.fromCharCode("0xFFFD")), "%EF%BF%BD");
checkEval(encodeURI.length === 1, "true");
checkEval(encodeURI.prototype === undefined, "true");
});

;__ce.end(undefined);
