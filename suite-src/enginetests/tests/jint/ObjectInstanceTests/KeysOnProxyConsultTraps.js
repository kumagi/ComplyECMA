/*---
description: jint ObjectInstanceTests::KeysOnProxyConsultTraps
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var calls = [];
var p = new Proxy({ a: 1, b: 2 }, {
    ownKeys: function (t) { calls.push('ownKeys'); return Reflect.ownKeys(t); },
    getOwnPropertyDescriptor: function (t, k) { calls.push('gopd:' + k); return Reflect.getOwnPropertyDescriptor(t, k); }
});
checkEval(JSON.stringify([Object.keys(p), calls]), "[[\"a\",\"b\"],[\"ownKeys\",\"gopd:a\",\"gopd:b\"]]");

;__ce.end(undefined);
