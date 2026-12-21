/*---
description: lumen tests::promise_already_resolved_is_per_resolver_pair
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var out = 'pending';
         var p = new Promise(function(res, rej) {
             res({ then: function(res2) { res2('adopted'); } });
             rej(new Error('ignored: pair already used'));
         });
         p.then(v => { out = 'ok:' + v; }, e => { out = 'rej:' + e; });
;
checkAsync(function () {
return out;
}, "ok:adopted");

;__ce.end(undefined, $DONE);
