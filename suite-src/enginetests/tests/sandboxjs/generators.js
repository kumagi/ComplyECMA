/*---
description: SandboxJS generators
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
function* gen() { yield 1; } const g = gen(); g.next(); return g.next().done
})(), "true");
});

testCase(1, function () {
checkEval((function () {
function* gen() { yield 1; return 42; } const g = gen(); g.next(); return g.next().value
})(), "42");
});

testCase(2, function () {
checkEval((function () {
return (function* () { yield 1; yield 2; })().next().value
})(), "1");
});

testCase(3, function () {
checkEval((function () {
function* gen() { yield 1; yield 2; } const g = gen(); try { g.throw(new Error("boom")); } catch(e) { return e.message }
})(), "boom");
});

testCase(4, function () {
checkEval((function () {
function* gen() { yield 1; yield 2; } const g = gen(); g.next(); try { g.throw(new Error("x")); } catch(e) { return e.message }
})(), "x");
});

testCase(5, function () {
checkEval((function () {
function* gen() { const x = yield 1; const y = yield 2; return x + y; } const g = gen(); g.next(); g.next(10); return g.next(20).value
})(), "30");
});

testCase(6, function () {
checkEval((function () {
function* gen() { try { yield 1; } catch(e) { yield e.message; } } const g = gen(); g.next(); return g.throw(new Error("boom")).value
})(), "boom");
});

testCase(7, function () {
checkEval((function () {
function* gen() { try { throw new Error("boom"); } finally { } } const g = gen(); try { g.next(); } catch (e) { return e.message; }
})(), "boom");
});

;__ce.end(undefined);
