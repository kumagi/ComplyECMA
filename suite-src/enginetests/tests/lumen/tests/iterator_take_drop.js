/*---
description: lumen tests::iterator_take_drop
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[1,2,3,4,5].values().take(2).toArray().join(',')
;
checkEval([1,2,3,4,5].values().drop(2).toArray().join(','), "3,4,5");
checkEval([1,2,3].values().take(10).toArray().join(','), "1,2,3");

;__ce.end(undefined);
