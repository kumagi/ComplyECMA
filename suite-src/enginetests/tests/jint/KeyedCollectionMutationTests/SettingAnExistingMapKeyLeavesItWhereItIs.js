/*---
description: jint KeyedCollectionMutationTests::SettingAnExistingMapKeyLeavesItWhereItIs
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var m = new Map([[1, 'a'], [2, 'b']]);
m.set(1, 'z');
checkEval([...m.keys()].join(',') + '|' + [...m.values()].join(','), "1,2|z,b");

;__ce.end(undefined);
