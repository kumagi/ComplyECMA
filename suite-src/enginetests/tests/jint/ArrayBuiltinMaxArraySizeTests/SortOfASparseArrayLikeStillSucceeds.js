/*---
description: jint ArrayBuiltinMaxArraySizeTests::SortOfASparseArrayLikeStillSucceeds
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = { length: 1000000, 5: 'b', 900: 'a' }; Array.prototype.sort.call(s); checkEval(s[0] + s[1], "ab");

;__ce.end(undefined);
