/*---
description: lumen tests::array_from_async
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
async function* g(){yield 1; yield 2;} var r4; Array.fromAsync(g()).then(a=>r4=a.join(','))
;
checkAsync(function () {
return r4;
}, "1,2");

;__ce.end(undefined, $DONE);
