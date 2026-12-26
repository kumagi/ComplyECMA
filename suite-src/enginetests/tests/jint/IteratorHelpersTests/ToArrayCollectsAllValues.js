/*---
description: jint IteratorHelpersTests::ToArrayCollectsAllValues
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* gen() { yield 1; yield 2; yield 3; }
checkEval(JSON.stringify([
    [1, 2, 3].values().toArray(),
    gen().toArray(),
    new Set(['a', 'b']).values().toArray()
]), "[[1,2,3],[1,2,3],[\"a\",\"b\"]]");

;__ce.end(undefined);
