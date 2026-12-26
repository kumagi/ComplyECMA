/*---
description: jint IteratorHelpersTests::IncludesComparesWithSameValueZero
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const sym = Symbol();
checkEval(JSON.stringify([
    [NaN].values().includes(NaN),
    [0].values().includes(-0),
    [-0].values().includes(0),
    [{}].values().includes({}),
    [sym].values().includes(sym)
]), "[true,true,true,false,true]");

;__ce.end(undefined);
