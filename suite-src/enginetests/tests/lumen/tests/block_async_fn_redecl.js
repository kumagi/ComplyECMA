/*---
description: lumen tests::block_async_fn_redecl
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
{ function f(){return 1} function f(){return 2} } 'ok'
;
checkAsync(function () {
async function f(){} async function f(){} return 'ok';
}, "ok");

;__ce.end(undefined, $DONE);
