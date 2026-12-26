/*---
description: njs unit::RegExp_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(/\d/.test('abc'), "false");
});

testCase(1, function () {
checkEval(/abc/i.test('ABC'), "true");
});

;__ce.end(undefined);
