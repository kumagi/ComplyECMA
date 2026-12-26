/*---
description: jint DateTests::SetTimeAtTheUpperClipBoundaryStillFormats
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var d = new Date(); d.setTime(8.64e15);
;
checkEval(d.toISOString(), "+275760-09-13T00:00:00.000Z");

;__ce.end(undefined);
