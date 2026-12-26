/*---
description: jint JsonTests::ParsedProtoKeyBecomesOwnDataPropertyWithReviver
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = JSON.parse('{"__proto__":{"a":1}}', function (k, v) { return v; });
checkEval(o.hasOwnProperty('__proto__')
    && Object.getPrototypeOf(o) === Object.prototype
    && o.__proto__.a === 1
    && !('a' in {})
    && Object.prototype.a === undefined, "true");

;__ce.end(undefined);
