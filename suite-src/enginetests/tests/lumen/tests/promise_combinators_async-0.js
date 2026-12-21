/*---
description: lumen tests::promise_combinators_async
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r; Promise.allSettled([Promise.resolve(1),Promise.reject(2)]).then(v=>r=v.map(x=>x.status).join(','))
;
checkAsync(function () {
return r;
}, "fulfilled,rejected");

;__ce.end(undefined, $DONE);
