/*---
description: njs unit::Async_Await
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
async function f() {}; checkEval(f.prototype, "undefined");
});

testCase(1, function () {
checkEval(evalText("async function f() {await 1}"), "undefined");
});

testCase(5, function () {
checkEval(evalText("function f() {async () => {await 1}}"), "undefined");
});

testCase(6, function () {
checkEval(evalText("let f = async () => {await 1}"), "undefined");
});

testCase(14, function () {
checkThrows("ReferenceError", function () {
new AsyncFunction()
});
});

;__ce.end(undefined);
