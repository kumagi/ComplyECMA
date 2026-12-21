/*---
description: lumen tests::jit_compact_warmed_property_probes_deopt_cleanly
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function read(o) { return o.x; }
             var a = { x: 1 };
             var otherShape = { pad: 0, x: 2 };
             for (var i = 0; i < 300; i++) read(a);
             var alternate = read(otherShape);
             Object.defineProperty(a, 'x', {
               get: function () { return 7; }, configurable: true
             });
             var accessor = read(a);
             var p1 = { x: 4 }, p2 = { x: 9 };
             var child = Object.create(p1);
             for (var i = 0; i < 300; i++) read(child);
             Object.setPrototypeOf(child, p2);
             checkEval(alternate + ':' + accessor + ':' + read(child), "2:7:9");

;__ce.end(undefined);
