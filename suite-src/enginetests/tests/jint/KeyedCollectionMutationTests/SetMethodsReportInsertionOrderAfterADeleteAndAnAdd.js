/*---
description: jint KeyedCollectionMutationTests::SetMethodsReportInsertionOrderAfterADeleteAndAnAdd
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = new Set([1, 2, 3]);
s.delete(1);
s.add(4);
checkEval([
  [...s].join(''),
  [...s.intersection(new Set([2, 3, 4]))].join(''),
  [...s.union(new Set([9]))].join(''),
  [...s.symmetricDifference(new Set([9]))].join(''),
  [...s.difference(new Set([9]))].join(''),
  [...s.difference(new Set([3]))].join('')
].join('|'), "234|234|2349|2349|234|24");

;__ce.end(undefined);
