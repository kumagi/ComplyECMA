/*---
description: lumen tests::promise_combinator_reject_noniterable
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r2; Promise.all([1,2,3]).then(a=>r2=a.join(','))
;
checkAsync(function () {
return r2;
}, "1,2,3");

;__ce.end(undefined, $DONE);
