/*---
description: lumen tests::array_from_async
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r; Array.fromAsync([1,2,3]).then(a=>r=a.join(','))
;
checkAsync(function () {
return r;
}, "1,2,3");

;__ce.end(undefined, $DONE);
