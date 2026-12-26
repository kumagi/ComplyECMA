/*---
description: jint ArrayTests::IncludesClampsAnOutOfRangeFromIndexOnArrayLikes
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Array.prototype.includes.call({ 0: 'a', length: 1 }, 'a', 1e20)
;
checkEval(Array.prototype.includes.call({ 0: 'a', length: 1 }, 'a', -1e20), "true");

;__ce.end(undefined);
