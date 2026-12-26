/*---
description: jint JsonSerializerTests::ReplacerFunctionAppliesToShapedObjects
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = JSON.parse('[{"a":1,"b":2},{"a":3,"b":4}]');
checkEval(JSON.stringify(a, function (k, v) { return k === 'b' ? undefined : v; }) === '[{"a":1},{"a":3}]', "true");

;__ce.end(undefined);
