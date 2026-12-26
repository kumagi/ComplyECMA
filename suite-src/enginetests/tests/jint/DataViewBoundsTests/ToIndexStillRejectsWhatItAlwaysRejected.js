/*---
description: jint DataViewBoundsTests::ToIndexStillRejectsWhatItAlwaysRejected
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var view = new DataView(new ArrayBuffer(16));
;
checkEval(view.getInt8(0.9), "0");
checkEval(view.getInt8(undefined), "0");

;__ce.end(undefined);
