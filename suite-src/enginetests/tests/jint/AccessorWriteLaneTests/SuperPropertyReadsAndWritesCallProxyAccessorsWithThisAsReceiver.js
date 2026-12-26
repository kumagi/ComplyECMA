/*---
description: jint AccessorWriteLaneTests::SuperPropertyReadsAndWritesCallProxyAccessorsWithThisAsReceiver
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
class A {}
Object.defineProperty(A.prototype, "x", {
    set: new Proxy(function (v) { log.push(this.name + "=" + v); }, {}),
    get: new Proxy(function () { return "got " + this.name; }, {})
});
class B extends A { constructor() { super(); this.name = "b"; } run() { super.x = 7; return super.x; } }
var r = new B().run();
var obj = { __proto__: A.prototype, name: "lit", m() { "use strict"; super.x = 8; return super.x; } };
checkEval([r, obj.m(), log.join()].join(" | "), "got b | got lit | b=7,lit=8");

;__ce.end(undefined);
