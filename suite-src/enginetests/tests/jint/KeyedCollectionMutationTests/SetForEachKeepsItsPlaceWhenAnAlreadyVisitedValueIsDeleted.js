/*---
description: jint KeyedCollectionMutationTests::SetForEachKeepsItsPlaceWhenAnAlreadyVisitedValueIsDeleted
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = new Set([1, 2, 3, 4]);
var seen = [];
s.forEach(function (v) { seen.push(v); if (v === 1) { s.delete(1); } });
checkEval(seen.join(','), "1,2,3,4");

;__ce.end(undefined);
