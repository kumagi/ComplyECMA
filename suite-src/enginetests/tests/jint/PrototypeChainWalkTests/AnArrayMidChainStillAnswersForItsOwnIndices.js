/*---
description: jint PrototypeChainWalkTests::AnArrayMidChainStillAnswersForItsOwnIndices
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var arr = [10, 20, 30];
var leaf = Object.create(Object.create(arr));
checkEval(leaf.length + '|' + ('2' in leaf) + '|' + ('3' in leaf) + '|' + leaf[1], "3|true|false|20");

;__ce.end(undefined);
