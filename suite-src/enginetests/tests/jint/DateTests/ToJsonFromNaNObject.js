/*---
description: jint DateTests::ToJsonFromNaNObject
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify({ date: new Date(NaN) }), "{\"date\":null}");

;__ce.end(undefined);
