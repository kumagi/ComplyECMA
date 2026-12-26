/*---
description: jint ArrayBuiltinTrapSequenceTests::ArrayIteratorPerformsOneGetPerElementAndNoHasProperty
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var p = new Proxy([3, 4, 5], {
    has(t, k) { log.push('has:' + String(k)); return k in t; },
    get(t, k) { log.push('get:' + String(k)); return t[k]; }
});
Array.from(p);
checkEval(log.join(','), "get:Symbol(Symbol.iterator),get:length,get:0,get:length,get:1,get:length,get:2,get:length");

;__ce.end(undefined);
