/*---
description: jint JsonSerializerTests::ToJsonOnShapedObjectIsInvoked
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = JSON.parse('[{"x":1,"y":2},{"x":3,"y":4}]');
a[0].toJSON = function (k) { return 'record-' + k; };
checkEval(JSON.stringify(a) === '["record-0",{"x":3,"y":4}]', "true");

;__ce.end(undefined);
