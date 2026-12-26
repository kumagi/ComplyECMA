/*---
description: jint ArgumentListMaxArraySizeTests::AListWrittenOutInTheSourceIsNotCounted
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([0, 1, 2, 3, 4].length, "5");

;__ce.end(undefined);
