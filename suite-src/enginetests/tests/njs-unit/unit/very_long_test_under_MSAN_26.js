/*---
description: njs unit::very_long_test_under_MSAN_26
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('абвг'.padEnd(10, 'ДЕЖЗ'), "абвгДЕЖЗДЕ");
});

testCase(1, function () {
checkThrows("TypeError", function () {
'abc'.padEnd(10, Symbol())
});
});

testCase(2, function () {
checkEval(encodeURI.name, "encodeURI");
});

testCase(3, function () {
checkEval(encodeURI.length, "1");
});

testCase(4, function () {
checkEval(encodeURI('012абв'), "012%D0%B0%D0%B1%D0%B2");
});

testCase(6, function () {
checkEval(encodeURI('~}|{`_^]\\[@?>=<;:/.-,+*)(\'&%$#"! '), "~%7D%7C%7B%60_%5E%5D%5C%5B@?%3E=%3C;:/.-,+*)('&%25$#%22!%20");
});

testCase(7, function () {
checkEval(encodeURIComponent.name, "encodeURIComponent");
});

testCase(8, function () {
checkEval(encodeURIComponent.length, "1");
});

testCase(9, function () {
checkEval(encodeURIComponent('~}|{`_^]\\[@?>=<;:/.-,+*)(\'&%$#"! '), "~%7D%7C%7B%60_%5E%5D%5C%5B%40%3F%3E%3D%3C%3B%3A%2F.-%2C%2B*)('%26%25%24%23%22!%20");
});

testCase(10, function () {
checkEval(decodeURI.name, "decodeURI");
});

testCase(11, function () {
checkEval(decodeURI.length, "1");
});

testCase(12, function () {
checkEval(decodeURI('%00'), "\u0000");
});

testCase(13, function () {
checkEval(decodeURI('%3012%D0%B0%D0%B1%D0%B2'), "012абв");
});

testCase(14, function () {
checkEval(decodeURI('%7e%7d%7c%7b%60%5f%5e%5d%5c%5b%40%3f%3e%3d%3c%3b%3a%2f%2e%2c%2b%2a%29%28%27%26%25%24%23%22%21%20'), "~}|{`_^]\\[%40%3f>%3d<%3b%3a%2f.%2c%2b*)('%26%%24%23\"! ");
});

;__ce.end(undefined);
