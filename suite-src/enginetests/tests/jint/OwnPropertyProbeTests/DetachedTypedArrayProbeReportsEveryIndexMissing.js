/*---
description: jint OwnPropertyProbeTests::DetachedTypedArrayProbeReportsEveryIndexMissing
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(8); var ta = new Uint8Array(b); ta.buffer.transfer(); ta
;
checkEval(0 in ta, "false");
checkEval(Object.keys(ta).length, "0");

;__ce.end(undefined);
