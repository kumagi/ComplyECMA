/*---
description: jint JsonSerializerTests::ShapedObjectWithDigitLeadingKeyFallsBackToSpecOrder
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = JSON.parse('{"b":1,"c":2}');
o['3'] = 3;
checkEval(JSON.stringify(o) === '{"3":3,"b":1,"c":2}' && Object.keys(o).join() === '3,b,c', "true");

;__ce.end(undefined);
