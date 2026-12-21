/*---
description: lumen tests::array_from_async
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r3; Array.fromAsync([1,2,3], x=>x*2).then(a=>r3=a.join(','))
;
checkAsync(function () {
return r3;
}, "2,4,6");

;__ce.end(undefined, $DONE);
