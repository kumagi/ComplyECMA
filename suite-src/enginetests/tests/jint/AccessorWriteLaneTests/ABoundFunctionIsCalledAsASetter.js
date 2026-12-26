/*---
description: jint AccessorWriteLaneTests::ABoundFunctionIsCalledAsASetter
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var target = { log: [] };
var o = Object.defineProperty({}, "p", { set: function (v) { this.log.push(v); }.bind(target) });
o.p = 1;
checkEval([Reflect.set(o, "p", 2), target.log.join()].join(" "), "true 1,2");

;__ce.end(undefined);
