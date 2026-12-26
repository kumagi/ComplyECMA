/*---
description: jint ArrayTests::ConcatOwnConstructorPropertyFallsBackToSlowPath
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = ['x'];
a.constructor = Array;
var r = a.concat([1, , 3]);
checkEval(JSON.stringify([r.length, 2 in r, r[0], r[1], r[3]]), "[4,false,\"x\",1,3]");

;__ce.end(undefined);
