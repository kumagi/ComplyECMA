/*---
description: jint KeyedCollectionMutationTests::MapIteratorResumesAtTheRightEntryAfterDeletesAndAdds
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var m = new Map([[1, 'a'], [2, 'b'], [3, 'c']]);
var it = m.entries();
var out = [it.next().value[0]];
m.delete(1);
m.delete(2);
out.push(it.next().value[0]);
m.set(4, 'd');
out.push(it.next().value[0]);
out.push(String(it.next().done));
checkEval(out.join(','), "1,3,4,true");

;__ce.end(undefined);
