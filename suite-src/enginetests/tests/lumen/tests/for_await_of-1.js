/*---
description: lumen tests::for_await_of
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
(async()=>{ var s=''; for await (const x of [Promise.resolve('a'),'b']) s+=x; globalThis.R2=s; })()
;
checkAsync(function () {
return globalThis.R2;
}, "ab");

;__ce.end(undefined, $DONE);
