/*---
description: lumen tests::promise_combinators_async
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r2; Promise.any([Promise.reject(1),Promise.resolve(9)]).then(v=>r2=v)
;
checkAsync(function () {
return r2;
}, "9");

;__ce.end(undefined, $DONE);
