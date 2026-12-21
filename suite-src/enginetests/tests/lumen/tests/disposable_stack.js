/*---
description: lumen tests::disposable_stack
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof DisposableStack
;
var log=''; var s=new DisposableStack(); s.use({[Symbol.dispose](){log+='a'}}); s.use({[Symbol.dispose](){log+='b'}}); s.dispose(); checkEval(log, "ba");
var s=new DisposableStack(); checkEval(s.disposed, "false");
var s=new DisposableStack(); s.dispose(); checkEval(s.disposed, "true");
var log=''; var s=new DisposableStack(); s.defer(()=>log+='d'); s.dispose(); checkEval(log, "d");
var log=''; var s=new DisposableStack(); s.adopt(5,v=>log+=v); s.dispose(); checkEval(log, "5");
var s=new DisposableStack(); s.use({[Symbol.dispose](){}}); var s2=s.move(); checkEval(s.disposed+','+s2.disposed, "true,false");
checkEval(typeof Symbol.dispose, "symbol");

;__ce.end(undefined);
