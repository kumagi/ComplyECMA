/*---
description: jint StringTests::SplitOnAnEmptyRegExpHonoursAUserSuppliedSplitSymbol
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var re = /(?:)/;
re[Symbol.split] = function () { return 'custom'; };
checkEval('abc'.split(re), "custom");

;__ce.end(undefined);
