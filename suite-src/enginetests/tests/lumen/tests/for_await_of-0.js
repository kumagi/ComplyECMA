/*---
description: lumen tests::for_await_of
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
async function* g(){yield 1;yield 2;yield 3} (async()=>{ var s=0; for await (const x of g()) s+=x; globalThis.R=s; })()
;
checkAsync(function () {
return globalThis.R;
}, "6");

;__ce.end(undefined, $DONE);
