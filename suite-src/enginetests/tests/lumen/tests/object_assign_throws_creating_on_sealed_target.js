/*---
description: lumen tests::object_assign_throws_creating_on_sealed_target
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var t = Object.seal({a: 1});
             var r;
             try { Object.assign(t, {a: 2, b: 3}); r = 'no throw'; }
             catch (e) { r = e.constructor.name + ':' + t.a + ':' + t.hasOwnProperty('b'); }
             checkEval(r, "TypeError:2:false");

;__ce.end(undefined);
