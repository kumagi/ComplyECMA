/*---
description: jint JsonTests::DuplicateProtoKeysLastValueWins
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = JSON.parse('{"__proto__":1,"__proto__":2}');
var d = Object.getOwnPropertyDescriptor(o, '__proto__');
checkEval(d.value === 2 && d.writable && d.enumerable && d.configurable
    && Object.getPrototypeOf(o) === Object.prototype, "true");

;__ce.end(undefined);
