/*---
description: jint ArrayTests::LastIndexOfMatchesStrictEqualityAndHoles
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){var a=[1,2,3,4,5];a.length=2;return a.lastIndexOf(3);})(), "-1");

;__ce.end(undefined);
