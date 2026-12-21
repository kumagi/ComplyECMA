/*---
description: lumen tests::regex_property_escapes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
/\p{L}/u.test('A')
;
checkEval(/\p{L}/u.test('3'), "false");
checkEval(/\P{L}/u.test('3'), "true");
checkEval(/\p{Nd}/u.test('7'), "true");
checkEval(/\p{Script=Greek}/u.test('α'), "true");
checkEval(/\p{Script=Greek}/u.test('a'), "false");
checkEval(/\p{sc=Grek}/u.test('α'), "true");
checkEval(/\p{White_Space}/u.test(' '), "true");
checkEval(/[\p{L}\p{N}]/u.test('5'), "true");
checkEval(/[^\p{L}]/u.test('A'), "false");
checkEval(/\p{Alphabetic}/u.test('A'), "true");
checkEval(/\p/.test('p'), "true");
});

testCase(1, function () {
checkThrows("SyntaxError", "/\\p{Bogus}/u");
});

;__ce.end(undefined);
