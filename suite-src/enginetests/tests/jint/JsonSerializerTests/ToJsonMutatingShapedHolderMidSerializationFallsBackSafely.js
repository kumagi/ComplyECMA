/*---
description: jint JsonSerializerTests::ToJsonMutatingShapedHolderMidSerializationFallsBackSafely
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = JSON.parse('{"a":1,"b":2,"c":3}');
o.b = { toJSON: function () { delete o.c; o.a = 100; return 'B'; } };
checkEval(JSON.stringify(o) === '{"a":1,"b":"B"}', "true");

;__ce.end(undefined);
