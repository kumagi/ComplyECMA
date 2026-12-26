/*---
description: jint ArrayExoticOrderingTests::TruncatingLengthStopsAtTheHighestNonConfigurableElement
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var arr = [];
arr[10] = 'a';
arr[20] = 'b';
Object.defineProperty(arr, 30, { value: 'keep', configurable: false, writable: true, enumerable: true });
arr[40] = 'c';
arr.length = 1;
checkEval([arr.length, 10 in arr, 20 in arr, 30 in arr, 40 in arr].join(','), "31,true,true,true,false");

;__ce.end(undefined);
