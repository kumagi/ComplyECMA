/*---
description: lumen tests::promise_subclass_resolver_settles_subclass_instance
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var out='pending';
         var r;
         class C2 extends Promise { constructor(ex) { super(ex); C2.last = this; } }
         var p = new C2(function(res, rej) { r = res; });
         out = 'id:' + (p === C2.last) + ':' + (Object.getPrototypeOf(p) === C2.prototype);
         r(1);
         p.then(v => { out = 'ok:' + v; }, e => { out = 'rej:' + e; });
;
checkAsync(function () {
return out;
}, "ok:1");

;__ce.end(undefined, $DONE);
