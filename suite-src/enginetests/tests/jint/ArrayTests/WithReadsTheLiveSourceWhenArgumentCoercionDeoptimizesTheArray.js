/*---
description: jint ArrayTests::WithReadsTheLiveSourceWhenArgumentCoercionDeoptimizesTheArray
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [0,1,2,3];
var r = a.with({ valueOf: function () { Object.defineProperty(a, '2', { get: function () { return 'G'; }, configurable: true }); return 0; } }, 'X');
checkEval(r.join(','), "X,1,G,3");

;__ce.end(undefined);
