/*---
description: jint ArrayTests::ConcatMixedHoleyArrayAndSpreadableObject
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var obj = { length: 3, 0: 'a', 2: 'c' };
obj[Symbol.isConcatSpreadable] = true;
var r = ['x'].concat([1, , 3], obj, 'tail');
checkEval(JSON.stringify([r.length, 2 in r, 5 in r, r[0], r[1], r[3], r[4], r[6], r[7]]), "[8,false,false,\"x\",1,3,\"a\",\"c\",\"tail\"]");

;__ce.end(undefined);
