/*---
description: jint ArraySparseKeyOrderTests::IndexKeysAreAscendingAfterARemovalReusesAStorageSlot
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [];
a[100000000] = 1;
a[10] = 2;
a[3] = 3;
delete a[10];
a[7] = 4;
checkEval(Reflect.ownKeys(a).join(), "3,7,100000000,length");

;__ce.end(undefined);
