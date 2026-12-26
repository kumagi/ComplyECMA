/*---
description: jint DestructuringTests::ADefaultIsNamedOnlyAfterAnIdentifierReference
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
[f = () => {}] = []; checkEval(f.name, "f");
});

testCase(1, function () {
({ f = () => {} } = {}); checkEval(f.name, "f");
});

testCase(2, function () {
({ a: f = () => {} } = {}); checkEval(f.name, "f");
});

testCase(3, function () {
for ([f = () => {}] of [[]]) ; checkEval(f.name, "f");
});

testCase(4, function () {
[f = class { static name = ''; }] = []; checkEval(f.name, "");
});

testCase(5, function () {
({ f = class { static name = ''; } } = {}); checkEval(f.name, "");
});

testCase(6, function () {
checkEval((function (f = class { static name = ''; }) { return f.name; })(), "");
});

testCase(7, function () {
[(f) = () => {}] = []; checkEval(f.name, "");
});

testCase(8, function () {
({ a: (f) = () => {} } = {}); checkEval(f.name, "");
});

testCase(9, function () {
[(f) = class { static x = this.name; }] = []; checkEval(f.x + f.name, "");
});

testCase(10, function () {
({ a: (f) = class { static x = this.name; } } = {}); checkEval(f.x + f.name, "");
});

;__ce.end(undefined);
