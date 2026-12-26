/*---
description: jint AccessorReadLaneTests::AnAccessorDeclaringOnlyASetterReadsUndefined
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var absent = {};
Object.defineProperty(absent, 'x', { set: function (v) { } });
var explicitUndefined = {};
Object.defineProperty(explicitUndefined, 'x', { get: undefined, set: function (v) { } });
checkEval(typeof absent.x + '/' + typeof explicitUndefined.x, "undefined/undefined");

;__ce.end(undefined);
