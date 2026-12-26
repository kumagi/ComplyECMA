/*---
description: jint GlobalTests::UnescapeAtEndOfString
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
unescape('%40');
;
checkEval(unescape('%40_'), "@_");
checkEval(unescape('%40%40'), "@@");
checkEval(unescape('%u0040'), "@");
checkEval(unescape('%u0040%u0040'), "@@");

;__ce.end(undefined);
