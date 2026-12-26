/*---
description: njs unit::Object_preventExtensions_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Object.isExtensible(function() {}), "true");
});

testCase(1, function () {
checkEval(Object.isExtensible(new Date('')), "true");
});

testCase(2, function () {
checkEval(Object.isExtensible(new RegExp('')), "true");
});

testCase(3, function () {
checkEval(Object.isExtensible(), "false");
});

testCase(4, function () {
checkEval(Object.isExtensible(1), "false");
});

testCase(5, function () {
checkEval(Object.isExtensible(''), "false");
});

testCase(6, function () {
checkEval(Object.isExtensible(Object.preventExtensions({})), "false");
});

testCase(7, function () {
checkEval(Object.isExtensible(Object.preventExtensions([])), "false");
});

testCase(8, function () {
checkEval(Object.isExtensible(Object.freeze({})), "false");
});

testCase(9, function () {
checkEval(Object.isExtensible(Object.freeze([])), "false");
});

testCase(10, function () {
checkEval(Object.isExtensible(undefined), "false");
});

;__ce.end(undefined);
