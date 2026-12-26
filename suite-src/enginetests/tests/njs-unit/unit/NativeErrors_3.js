/*---
description: njs unit::NativeErrors_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "try { } catch(e) {break;}");
});

testCase(1, function () {
checkThrows("SyntaxError", "try { continue; } finally {}");
});

testCase(2, function () {
checkThrows("SyntaxError", "try { break; } finally {}");
});

testCase(3, function () {
checkThrows("SyntaxError", "try\n {\n try\n {\n continue; } finally {} } finally {}");
});

;__ce.end(undefined);
