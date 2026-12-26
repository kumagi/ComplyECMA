/*---
description: jint KeyedCollectionMutationTests::AnExhaustedSetIteratorStaysDone
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = new Set([1]);
var it = s.values();
it.next();
var first = it.next().done;
s.add(2);
checkEval(String(first) + ',' + String(it.next().done), "true,true");

;__ce.end(undefined);
