/*---
description: lumen tests::promise_try_regexp_escape
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r; Promise.try((a,b)=>a+b,2,3).then(v=>r=v)
;
checkAsync(function () {
return r;
}, "5");

;__ce.end(undefined, $DONE);
