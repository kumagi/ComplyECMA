/*---
description: njs unit::Octal_escape_sequences_are_not_allowed_in_strict_mode
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(evalText("'\\0a'"), "\u0000a");
});

testCase(10, function () {
checkEval(evalText("'\\aa'"), "aa");
});

testCase(11, function () {
checkEval(evalText("'\\*a'"), "*a");
});

testCase(12, function () {
checkThrows("SyntaxError", "`\\7`");
});

testCase(13, function () {
checkThrows("SyntaxError", "`\\9`");
});

;__ce.end(undefined);
