/*---
description: jint MapTests::KeysAndValuesIteratorsProduceExpectedSequence
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var map = new Map([['a', 1], ['b', 2], ['c', 3]]);
;
checkEval([...map.keys()].join(','), "a,b,c");
checkEval([...map.values()].join(','), "1,2,3");

;__ce.end(undefined);
