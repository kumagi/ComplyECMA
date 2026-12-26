/*---
description: jint ArrayTests::ArrayFromIteratorWithMapperPassesIndices
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify(Array.from(new Set(['a', 'b']), function (v, i) { return v + i; })), "[\"a0\",\"b1\"]");

;__ce.end(undefined);
