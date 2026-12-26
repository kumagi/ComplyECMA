/*---
description: jint AccessorWriteLaneTests::AnInheritedProxySetterRunsItsApplyTrapWithTheReceiverAndTheValue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var calls = [];
var setter = new Proxy(function (v) { this.stored = v; }, {
    apply(t, thisArg, args) { calls.push(thisArg.tag + ":" + args.join()); return Reflect.apply(t, thisArg, args); }
});
var proto = Object.defineProperty({}, "p", { set: setter });
var child = Object.create(proto);
child.tag = "child";
child.p = 5;
checkEval([calls.join(), child.stored, Object.hasOwn(proto, "stored")].join(" "), "child:5 5 false");

;__ce.end(undefined);
