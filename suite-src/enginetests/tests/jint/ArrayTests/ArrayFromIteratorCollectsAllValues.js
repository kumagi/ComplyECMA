/*---
description: jint ArrayTests::ArrayFromIteratorCollectsAllValues
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var fromSet = Array.from(new Set([1, 2, 3, 2, 1]));
function* gen() { yield 'a'; yield 'b'; }
var fromGen = Array.from(gen());
checkEval(JSON.stringify([fromSet, fromGen]), "[[1,2,3],[\"a\",\"b\"]]");

;__ce.end(undefined);
