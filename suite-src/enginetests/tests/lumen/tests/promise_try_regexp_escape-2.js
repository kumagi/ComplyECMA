/*---
description: lumen tests::promise_try_regexp_escape
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r2; Promise.try(()=>{throw new Error('x')}).catch(e=>r2=e.message)
;
checkAsync(function () {
return r2;
}, "x");

;__ce.end(undefined, $DONE);
