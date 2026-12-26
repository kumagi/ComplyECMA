/*---
description: jint ArrayBuiltinTrapSequenceTests::ConcatSetsTheResultLengthRatherThanDefiningIt
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var target = { length: 0 };
var p = new Proxy(target, {
    set(t, k, v) { log.push('set:' + String(k)); t[k] = v; return true; },
    defineProperty(t, k, d) { log.push('define:' + String(k)); return Reflect.defineProperty(t, k, d); }
});
var a = [1, 2];
a.constructor = { [Symbol.species]: function () { return p; } };
a.concat();
checkEval(log.join(','), "define:0,define:1,set:length");

;__ce.end(undefined);
