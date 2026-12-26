/*---
description: jint ModuloOperandLaneTests::GetterAndSuspensionKeepEvaluationOrder
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((() => {
    let reads = 0;
    const obj = { get n() { reads++; return 11; }};
    function f() { with (obj) { return n % 3; } }
    if (f() !== 2 || f() !== 2 || reads !== 2) return false;
    let a = 11;
    function* g() { return a % (yield 3); }
    const it = g();
    if (it.next().value !== 3) return false;
    a = 99;
    return it.next(3).value === 2;
})(), "true");

;__ce.end(undefined);
