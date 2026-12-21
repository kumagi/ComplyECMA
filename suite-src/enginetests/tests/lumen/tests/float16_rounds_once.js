/*---
description: lumen tests::float16_rounds_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var dv=new DataView(new ArrayBuffer(8)); dv.setFloat16(0, 2.980232238769532e-8); dv.getFloat16(0)
;
var dv=new DataView(new ArrayBuffer(8)); dv.setFloat16(0, 2.9802322387695312e-8); checkEval(dv.getFloat16(0), "0");
checkEval(Math.f16round(1.337), "1.3369140625");

;__ce.end(undefined);
