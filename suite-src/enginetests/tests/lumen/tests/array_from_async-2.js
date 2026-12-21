/*---
description: lumen tests::array_from_async
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r2; Array.fromAsync([Promise.resolve(5),6]).then(a=>r2=a.join(','))
;
checkAsync(function () {
return r2;
}, "5,6");

;__ce.end(undefined, $DONE);
