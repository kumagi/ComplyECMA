/*---
description: lumen tests::float16_array
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Math.f16round(1)
;
checkEval(Math.f16round(0.5), "0.5");
checkEval(Math.f16round(2), "2");
checkEval(Math.f16round(1.337), "1.3369140625");
checkEval(Math.f16round(1e10), "Infinity");
checkEval(Math.f16round(-0), "0");
checkEval(Object.is(Math.f16round(-0),-0), "true");
typeof Float16Array
;
checkEval(Float16Array.BYTES_PER_ELEMENT, "2");
checkEval(new Float16Array([1,2,3]).length, "3");
checkEval(new Float16Array([1.5,2.5])[1], "2.5");
var a=new Float16Array(2); a[0]=1.337; checkEval(a[0], "1.3369140625");
checkEval(new Float16Array([0.1])[0], "0.0999755859375");
checkEval(new Float16Array([65504])[0], "65504");
checkEval(new Float16Array([NaN])[0], "NaN");

;__ce.end(undefined);
