/*---
description: jint EngineTests::ShouldStartWith_3
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval('abc'.startsWith('bcde', 1), "false");

;__ce.end(undefined);
