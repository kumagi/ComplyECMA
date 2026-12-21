/*---
description: lumen tests::promise_all_user_then
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r3; Promise.race([Promise.resolve('a'),Promise.resolve('b')]).then(v=>r3=v)
;
checkAsync(function () {
return r3;
}, "a");

;__ce.end(undefined, $DONE);
