/*---
description: jint ModuloOperandLaneTests::DeclinedOperandsPreserveCoercionAndErrors
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((() => {
    let log = '';
    function f(a, b) { return a % b; }
    const a = {valueOf() { log += 'a'; return 11; }};
    const b = {valueOf() { log += 'b'; return 3; }};
    if (f(a, b) !== 2 || log !== 'ab') return false;
    if (f(11n, 3n) !== 2n || f('11', '3') !== 2) return false;
    try { f(11n, 3); return false; } catch(e) { if (!(e instanceof TypeError)) return false; }
    try { f(Symbol(), 3); return false; } catch(e) { if (!(e instanceof TypeError)) return false; }
    try { { const result = x % 3; let x = 11; } return false; }
    catch(e) { if (!(e instanceof ReferenceError)) return false; }
    return true;
})(), "true");

;__ce.end(undefined);
