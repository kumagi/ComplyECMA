/*---
description: lumen tests::async_disposable_stack
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof AsyncDisposableStack
;
checkEval(typeof Symbol.asyncDispose, "symbol");
var s=new AsyncDisposableStack(); checkEval(s.disposed, "false");
typeof new AsyncDisposableStack()[Symbol.asyncDispose]
;
var s=new AsyncDisposableStack(); s.use({[Symbol.asyncDispose](){}}); var s2=s.move(); checkEval(s.disposed+','+s2.disposed, "true,false");

;__ce.end(undefined);
