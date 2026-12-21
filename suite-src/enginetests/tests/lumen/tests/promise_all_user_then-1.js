/*---
description: lumen tests::promise_all_user_then
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r2; Promise.all([Promise.resolve(1),Promise.resolve(2)]).then(a=>r2=a.join(','))
;
checkAsync(function () {
return r2;
}, "1,2");

;__ce.end(undefined, $DONE);
