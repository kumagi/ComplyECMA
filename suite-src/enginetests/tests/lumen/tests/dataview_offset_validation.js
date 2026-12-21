/*---
description: lumen tests::dataview_offset_validation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new DataView(new ArrayBuffer(8),2).byteLength
;
checkEval(new DataView(new ArrayBuffer(8),2,4).byteLength, "4");
checkEval(new DataView(new ArrayBuffer(8)).byteLength, "8");

;__ce.end(undefined);
