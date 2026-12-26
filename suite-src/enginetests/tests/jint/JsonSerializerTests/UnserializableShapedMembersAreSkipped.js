/*---
description: jint JsonSerializerTests::UnserializableShapedMembersAreSkipped
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = JSON.parse('{"a":1,"b":2}');
o.fn = function () {};      // stays shaped: post-parse adds transition the shape
o.u = undefined;
checkEval(JSON.stringify(o) === '{"a":1,"b":2}', "true");

;__ce.end(undefined);
