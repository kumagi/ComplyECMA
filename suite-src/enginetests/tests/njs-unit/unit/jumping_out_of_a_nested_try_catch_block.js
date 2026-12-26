/*---
description: njs unit::jumping_out_of_a_nested_try_catch_block
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var r = 0; function f () { try { try {return 'a';} finally { r++; }}                 finally { r++; } }; checkEval([f(), r], "a,2");
});

testCase(1, function () {
checkThrows("TypeError", function () {
function f() { Object.prototype.toString = 1; };Object.prototype.toString = f;(function () { try { 's'[{}](); } catch (e) { throw e; } })()
});
});

testCase(2, function () {
var i; for (i = 0; i < 10; i++) { i += 1 } checkEval(i, "10");
});

testCase(3, function () {
var n = 5, f = 1; while (n--) f *= n + 1; checkEval(f, "120");
});

testCase(4, function () {
var n = 5, f = 1; while (n) { f *= n; n-- } checkEval(f, "120");
});

;__ce.end(undefined);
