/*---
description: jint KeyedCollectionMutationTests::MapForEachKeepsItsPlaceWhenAnAlreadyVisitedKeyIsDeleted
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var m = new Map([[1, 'a'], [2, 'b'], [3, 'c'], [4, 'd']]);
var seen = [];
m.forEach(function (v, k) { seen.push(k + '=' + v); if (k === 1) { m.delete(1); } });
checkEval(seen.join(','), "1=a,2=b,3=c,4=d");

;__ce.end(undefined);
