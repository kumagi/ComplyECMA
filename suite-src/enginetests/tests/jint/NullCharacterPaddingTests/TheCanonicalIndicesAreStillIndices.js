/*---
description: jint NullCharacterPaddingTests::TheCanonicalIndicesAreStillIndices
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[1, 2, 3]['0'] === 1 && [1, 2, 3]['2'] === 3
;
checkEval((function () { var a = []; a['0'] = 'x'; a['10'] = 'y'; return a.length; })(), "11");
checkEval((function () { var a = [1, 2, 3]; return a[1]; })(), "2");

;__ce.end(undefined);
