/*---
description: jint RegExpFusedReplaceBufferTests::AHugeReplaceDoesNotPinItsStorage
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval('ab'.repeat(5000).replace(/(a)b/g, 'b$1').length, "10000");

;__ce.end(undefined);
