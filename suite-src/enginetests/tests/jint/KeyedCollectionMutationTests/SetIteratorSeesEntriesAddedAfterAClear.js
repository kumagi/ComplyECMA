/*---
description: jint KeyedCollectionMutationTests::SetIteratorSeesEntriesAddedAfterAClear
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = new Set([1, 2, 3]);
var it = s.values();
var out = [it.next().value];
s.clear();
s.add(7);
s.add(8);
out.push(it.next().value);
out.push(it.next().value);
out.push(String(it.next().done));
checkEval(out.join(','), "1,7,8,true");

;__ce.end(undefined);
