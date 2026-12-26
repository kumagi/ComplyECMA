/*---
description: jint KeyedCollectionMutationTests::SetIteratorResumesAtTheRightEntryAfterDeletesAndAdds
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = new Set([1, 2, 3]);
var it = s.values();
var out = [it.next().value];
s.delete(1);
s.delete(2);
out.push(it.next().value);
s.add(4);
out.push(it.next().value);
out.push(String(it.next().done));
checkEval(out.join(','), "1,3,4,true");

;__ce.end(undefined);
