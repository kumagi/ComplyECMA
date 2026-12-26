/*---
description: jint KeyedCollectionMutationTests::MapForEachRevisitsAKeyDeletedAndReAddedWhileVisiting
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var m = new Map([[1, 'a'], [2, 'b'], [3, 'c']]);
var seen = [];
var once = true;
m.forEach(function (v, k) {
  seen.push(k);
  if (k === 2 && once) { once = false; m.delete(2); m.set(2, 'B'); }
});
checkEval(seen.join(',') + '|' + [...m.keys()].join(','), "1,2,3,2|1,3,2");

;__ce.end(undefined);
