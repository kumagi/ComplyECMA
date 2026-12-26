/*---
description: njs unit::StringIteratorPrototype
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(typeof String.prototype[Symbol.iterator] == 'function', "true");
});

testCase(1, function () {
var x = Object.getPrototypeOf(''[Symbol.iterator]());checkEval(typeof x.next == 'function', "true");
});

testCase(2, function () {
checkThrows("SyntaxError", "`");
});

testCase(3, function () {
checkThrows("SyntaxError", "`$");
});

testCase(4, function () {
checkThrows("SyntaxError", "`${");
});

testCase(5, function () {
checkThrows("SyntaxError", "`${a");
});

testCase(6, function () {
checkThrows("SyntaxError", "`${}");
});

testCase(7, function () {
checkThrows("SyntaxError", "`${a}");
});

testCase(8, function () {
checkThrows("SyntaxError", "`${a}bc");
});

testCase(9, function () {
checkThrows("SyntaxError", "`\\");
});

testCase(10, function () {
checkThrows("SyntaxError", "`\\${a}bc");
});

testCase(13, function () {
var v = undefined; var u8 = 'α';checkEval([`undefined${u8}`.length, `undefineQ${u8}`.length], "10,10");
});

testCase(14, function () {
checkEval(`text1
text2`, "text1\ntext2");
});

;__ce.end(undefined);
