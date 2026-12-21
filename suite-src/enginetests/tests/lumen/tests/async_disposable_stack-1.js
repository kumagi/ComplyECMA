/*---
description: lumen tests::async_disposable_stack
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var log=''; var s=new AsyncDisposableStack(); s.defer(()=>{log+='a'}); s.defer(()=>{log+='b'}); s.disposeAsync().then(()=>log+='!')
;
checkAsync(function () {
return log;
}, "ba!");

;__ce.end(undefined, $DONE);
