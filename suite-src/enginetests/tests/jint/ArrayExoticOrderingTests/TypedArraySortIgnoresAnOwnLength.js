/*---
description: jint ArrayExoticOrderingTests::TypedArraySortIgnoresAnOwnLength
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ta = new Int8Array([3, 2, 1]);
Object.defineProperty(ta, 'length', { value: 2 });
ta.sort(function (a, b) { return a - b; });
checkEval(ta.toString(), "1,2,3");

;__ce.end(undefined);
