/*---
description: jint ArrayExoticOrderingTests::TruncatingADenseArrayStopsAtTheHighestNonConfigurableElement
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var arr = [0, 1, 2, 3, 4];
Object.defineProperty(arr, 2, { value: 2, configurable: false, writable: true, enumerable: true });
arr.length = 0;
checkEval([arr.length, 0 in arr, 1 in arr, 2 in arr, 3 in arr, 4 in arr].join(','), "3,true,true,true,false,false");

;__ce.end(undefined);
