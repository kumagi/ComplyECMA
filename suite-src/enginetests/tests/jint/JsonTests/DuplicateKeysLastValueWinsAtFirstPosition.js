/*---
description: jint JsonTests::DuplicateKeysLastValueWinsAtFirstPosition
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = JSON.parse('{"a":1,"b":9,"a":2}');
checkEval(o.a === 2
    && JSON.stringify(Object.keys(o)) === '["a","b"]'
    && JSON.stringify(o) === '{"a":2,"b":9}', "true");

;__ce.end(undefined);
