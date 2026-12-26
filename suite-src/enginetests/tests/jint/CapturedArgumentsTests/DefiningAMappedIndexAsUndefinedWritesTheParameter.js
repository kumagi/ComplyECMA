/*---
description: jint CapturedArgumentsTests::DefiningAMappedIndexAsUndefinedWritesTheParameter
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f(a) { Object.defineProperty(arguments, '0', { value: undefined }); return a; } checkEval(f(1), "undefined");
});

testCase(1, function () {
function f(a) { Object.defineProperty(arguments, '0', { value: undefined }); return arguments[0]; } checkEval(f(1), "undefined");
});

testCase(2, function () {
function f(a) { return [() => arguments, () => a]; } var r = f(1); Object.defineProperty(r[0](), '0', { value: undefined }); checkEval(r[1](), "undefined");
});

;__ce.end(undefined);
