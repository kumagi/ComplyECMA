/*---
description: jint RegExpTests::MatchGlobalUnicodeNoMatchesReturnsNull
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval('abc'.match(/\d/gu) === null, "true");

;__ce.end(undefined);
