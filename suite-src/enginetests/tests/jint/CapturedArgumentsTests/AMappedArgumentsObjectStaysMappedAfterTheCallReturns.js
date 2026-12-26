/*---
description: jint CapturedArgumentsTests::AMappedArgumentsObjectStaysMappedAfterTheCallReturns
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f(a) { return [() => arguments[0], v => { a = v; }, v => { arguments[0] = v; }, () => a]; } var r = f(1); r[1](2); var x = r[0](); r[2](3); checkEval(x + "," + r[3](), "2,3");
});

testCase(1, function () {
function f(a) { return [() => arguments[0], v => { a = v; }, v => { arguments[0] = v; }, () => a]; } var r = f({ v: 1 }); r[1](2); var x = r[0](); r[2](3); checkEval(x + "," + r[3](), "2,3");
});

testCase(2, function () {
function f(a) { return [arguments, () => a, v => { a = v; }]; } var r = f(1); r[0][0] = 5; var x = r[1](); r[2](7); checkEval(x + "," + r[0][0], "5,7");
});

testCase(3, function () {
function f(a, b) { return [() => arguments, v => { b = v; }]; } var r = f(1, 2, 3); r[1](9); var args = r[0](); checkEval([args[0], args[1], args[2], args.length].join(), "1,9,3,3");
});

testCase(4, function () {
function f(a) { "use strict"; return [() => arguments[0], v => { a = v; }, v => { arguments[0] = v; }, () => a]; } var r = f(1); r[1](2); var x = r[0](); r[2](3); checkEval(x + "," + r[3]() + "," + r[0](), "1,2,3");
});

testCase(5, function () {
function f(a = 0) { return [() => arguments[0], v => { a = v; }, v => { arguments[0] = v; }, () => a]; } var r = f(1); r[1](2); var x = r[0](); r[2](3); checkEval(x + "," + r[3]() + "," + r[0](), "1,2,3");
});

;__ce.end(undefined);
