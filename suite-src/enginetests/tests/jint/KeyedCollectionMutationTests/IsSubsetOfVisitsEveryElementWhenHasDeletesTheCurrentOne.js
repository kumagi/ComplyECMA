/*---
description: jint KeyedCollectionMutationTests::IsSubsetOfVisitsEveryElementWhenHasDeletesTheCurrentOne
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = new Set([1]);
var seen = [];
var newKeys = [2, 3, 4, 5];
var setLike = {
  size: 100,
  has: function (v) {
    seen.push(v);
    s.delete(v);
    if (newKeys.length) { s.add(newKeys.shift()); }
    return true;
  },
  keys: function () { throw new Error('unexpected keys'); }
};
checkEval(String(s.isSubsetOf(setLike)) + '|' + seen.join(',') + '|' + s.size, "true|1,2,3,4,5|0");

;__ce.end(undefined);
