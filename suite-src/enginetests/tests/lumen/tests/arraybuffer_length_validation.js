/*---
description: lumen tests::arraybuffer_length_validation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new ArrayBuffer(NaN).byteLength
;
checkEval(new ArrayBuffer(8.9).byteLength, "8");
checkEval(new ArrayBuffer(8).byteLength, "8");

;__ce.end(undefined);
