/*---
description: jint DataViewBoundsTests::AnOrdinaryReadAndWriteRoundTrip
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var view = new DataView(new ArrayBuffer(24), 4, 16);
view.setFloat64(0, 1.5);
view.setInt32(8, 123456, true);
;
checkEval(view.byteLength, "16");
checkEval(view.byteOffset, "4");
checkEval(view.getFloat64(0), "1.5");
checkEval(view.getInt32(8, true), "123456");
checkEval(new DataView(view.buffer).getInt32(0), "0");

;__ce.end(undefined);
