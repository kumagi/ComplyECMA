/*---
description: jint AccessorReadLaneTests::AGetterKeepsItsIdentityThroughGetOwnPropertyDescriptor
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var g = function () { return 1; };
var o = {};
Object.defineProperty(o, 'x', { get: g, configurable: true });
var d = Object.getOwnPropertyDescriptor(o, 'x');
checkEval((d.get === g) && (d.set === undefined) && (o.x === 1), "true");

;__ce.end(undefined);
