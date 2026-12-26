/*---
description: jint KeyedCollectionMutationTests::SetForEachRevisitsAValueDeletedAndReAddedWhileVisiting
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = new Set([1, 2, 3]);
var seen = [];
var once = true;
s.forEach(function (v) {
  seen.push(v);
  if (v === 2 && once) { once = false; s.delete(2); s.add(2); }
});
checkEval(seen.join(',') + '|' + [...s].join(','), "1,2,3,2|1,3,2");

;__ce.end(undefined);
