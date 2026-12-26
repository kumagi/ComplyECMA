/*---
description: jint KeyedCollectionMutationTests::IntersectionRevisitsAnElementItsHasCallbackReAdded
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var seen = [];
var setLike = {
  size: 100,
  has: function (v) {
    if (v === 2 && seen.indexOf(v) < 0) { s.delete(v); s.add(v); }
    seen.push(v);
    return true;
  },
  keys: function () { throw new Error('unexpected keys'); }
};
var s = new Set([1, 2, 3]);
checkEval([...s.intersection(setLike)].join(',') + '|' + seen.join(','), "1,2,3|1,2,3,2");

;__ce.end(undefined);
