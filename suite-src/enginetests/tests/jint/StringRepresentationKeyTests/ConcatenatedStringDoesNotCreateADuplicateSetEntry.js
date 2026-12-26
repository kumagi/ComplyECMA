/*---
description: jint StringRepresentationKeyTests::ConcatenatedStringDoesNotCreateADuplicateSetEntry
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = ['a', 'abc']; a[0] += 'b'; a[0] += 'c'; checkEval(new Set(a).size, "1");

;__ce.end(undefined);
