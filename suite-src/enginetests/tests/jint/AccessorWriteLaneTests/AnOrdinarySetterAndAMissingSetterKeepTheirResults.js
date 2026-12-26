/*---
description: jint AccessorWriteLaneTests::AnOrdinarySetterAndAMissingSetterKeepTheirResults
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var r = [];
var o = Object.defineProperty({}, "p", { set: function (v) { this.v = v; }, get: function () { return 1; } });
r.push(Reflect.set(o, "p", 2), o.v);
var g = Object.defineProperty({}, "p", { get: function () { return 1; } });
r.push(Reflect.set(g, "p", 2));
try { (function () { "use strict"; g.p = 1; })(); r.push("no throw"); } catch (e) { r.push(e.name); }
checkEval(r.join(), "true,2,false,TypeError");

;__ce.end(undefined);
