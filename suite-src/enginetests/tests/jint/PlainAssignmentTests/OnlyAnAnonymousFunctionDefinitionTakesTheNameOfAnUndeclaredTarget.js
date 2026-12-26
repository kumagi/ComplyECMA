/*---
description: jint PlainAssignmentTests::OnlyAnAnonymousFunctionDefinitionTakesTheNameOfAnUndeclaredTarget
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () { f = () => {}; return f.name; })(), "f");
});

testCase(1, function () {
checkEval((function () { eval('f = () => {}'); return f.name; })(), "f");
});

testCase(2, function () {
(0, eval)('f = () => {}'); checkEval(f.name, "f");
});

testCase(3, function () {
with ({}) { f = () => {}; } checkEval(f.name, "f");
});

testCase(4, function () {
for (f = () => {}; false;) ; checkEval(f.name, "f");
});

testCase(5, function () {
var names = []; for (var i = 0; i < 3; i++) { delete globalThis.f; f = () => {}; names.push(f.name); } checkEval(names.join(), "f,f,f");
});

testCase(6, function () {
function* g() { f = () => {}; yield; return f.name; } var it = g(); it.next(); checkEval(it.next().value, "f");
});

;__ce.end(undefined);
