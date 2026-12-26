/*---
description: jint StringTests::IncludesHandlesAnOutOfRangeFromIndex
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'abc'.includes('b', 1e20)
;
checkEval('abc'.includes('', 1e20), "true");
checkEval('abc'.includes('b', -1e20), "true");

;__ce.end(undefined);
