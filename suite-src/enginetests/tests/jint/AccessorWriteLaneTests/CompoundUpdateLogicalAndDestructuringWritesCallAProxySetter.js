/*---
description: jint AccessorWriteLaneTests::CompoundUpdateLogicalAndDestructuringWritesCallAProxySetter
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var val = 1;
var o = Object.defineProperty({}, "p", {
    get: new Proxy(function () { return val; }, {}),
    set: new Proxy(function (v) { log.push(v); val = v; }, {})
});
o.p += 2; o.p++; o.p ||= 9; o.p &&= 20;
[o.p] = [30];
({ q: o.p } = { q: 40 });
checkEval(log.join() + " " + val, "3,4,20,30,40 40");

;__ce.end(undefined);
