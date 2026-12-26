/*---
description: jint ArrayUnshiftNoArgumentsTests::NoArgumentsOnAnArrayLeavesHolesAndLength
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [1, , 3];
var r = a.unshift();
checkEval(r + " " + a.length + " " + (1 in a) + " " + a.join("-"), "3 3 false 1--3");

;__ce.end(undefined);
