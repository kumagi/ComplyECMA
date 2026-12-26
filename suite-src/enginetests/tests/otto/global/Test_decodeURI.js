/*---
description: otto global::Test_decodeURI
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("URIError", function () {
decodeURI("http://example.com/ _^#%")
});
});

testCase(1, function () {
checkThrows("URIError", function () {
decodeURI("%DF%7F")
});
});

testCase(2, function () {
decodeURI(encodeURI("http://example.com/ Nothing happens."))
;
checkEval(decodeURI(encodeURI("http://example.com/ _^#"))
, "http://example.com/ _^#");
checkEval(decodeURI.length === 1, "true");
checkEval(decodeURI.prototype === undefined, "true");
});

;__ce.end(undefined);
