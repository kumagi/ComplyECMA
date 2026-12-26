/*---
description: jint RegExpFusedReplaceBufferTests::ASmallReplaceLeavesItsBufferForTheNextOne
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval('xaby'.replace(/(a)b/g, 'b$1'), "xbay");

;__ce.end(undefined);
