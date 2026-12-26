/*---
description: otto array::TestArray_isArray
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        [ Array.isArray.length, Array.isArray(), Array.isArray([]), Array.isArray({}) ];
;
checkEval(Array.isArray(Math), "false");

;__ce.end(undefined);
