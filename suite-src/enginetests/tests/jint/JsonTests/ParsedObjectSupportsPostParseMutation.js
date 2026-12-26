/*---
description: jint JsonTests::ParsedObjectSupportsPostParseMutation
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = JSON.parse('{"a":1,"b":2}');
var ok = !('x' in o);
o.x = 3;
ok = ok && o.x === 3 && ('x' in o);
delete o.b;
ok = ok && !('b' in o) && JSON.stringify(Object.keys(o)) === '["a","x"]';
Object.defineProperty(o, 'acc', { get: function () { return o.a + 10; }, configurable: true });
ok = ok && o.acc === 11;
Object.freeze(o);
o.a = 42;
checkEval(ok && o.a === 1 && Object.isFrozen(o), "true");

;__ce.end(undefined);
