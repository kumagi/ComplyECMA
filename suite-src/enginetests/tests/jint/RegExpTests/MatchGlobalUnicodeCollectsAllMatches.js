/*---
description: jint RegExpTests::MatchGlobalUnicodeCollectsAllMatches
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify('a1b22c333'.match(/\d+/gu)), "[\"1\",\"22\",\"333\"]");

;__ce.end(undefined);
