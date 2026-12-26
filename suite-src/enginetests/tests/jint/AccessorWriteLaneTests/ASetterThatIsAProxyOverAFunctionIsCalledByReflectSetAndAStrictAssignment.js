/*---
description: jint AccessorWriteLaneTests::ASetterThatIsAProxyOverAFunctionIsCalledByReflectSetAndAStrictAssignment
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var out = [];
var log = [];
var setter = new Proxy(function (v) { log.push("setter " + v); }, {});
var o = Object.defineProperty({}, "p", { set: setter, configurable: true });
out.push(Reflect.set(o, "p", 2) + " " + JSON.stringify(log));
try { (function () { "use strict"; o.p = 3; })(); out.push("strict assignment ok " + JSON.stringify(log)); }
catch (e) { out.push("strict assignment: " + e.name); }
checkEval(out.join("\n"), "true [\"setter 2\"]\nstrict assignment ok [\"setter 2\",\"setter 3\"]");

;__ce.end(undefined);
