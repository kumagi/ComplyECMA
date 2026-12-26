/*---
description: njs unit::values_hash_long_vs_long_string_collision_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f() {} checkEval(f.__proto__ === Function.prototype, "true");
});

testCase(3, function () {
checkEval((function(){}).constructor === Function, "true");
});

testCase(10, function () {
checkEval((new Function('1;'.repeat(2**13) + 'return 2'))(), "2");
});

testCase(11, function () {
checkEval((new Function('return' + '~'.repeat(2**13) + '3'))(), "3");
});

testCase(12, function () {
checkEval((new Function('return' + '~'.repeat(2**13+1) + '3'))(), "-4");
});

testCase(13, function () {
checkThrows("SyntaxError", "new Function('new '.repeat(2**13));");
});

testCase(14, function () {
checkEval((new Function('return ' + 'typeof '.repeat(2**13) + 'x'))(), "string");
});

;__ce.end(undefined);
