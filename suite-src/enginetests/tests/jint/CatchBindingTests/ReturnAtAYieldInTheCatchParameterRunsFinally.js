/*---
description: jint CatchBindingTests::ReturnAtAYieldInTheCatchParameterRunsFinally
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

const log = [];
function* g() {
  try { throw {}; }
  catch ({ a = yield 1 }) { log.push('catch'); }
  finally { log.push('finally'); }
}
const it = g();
log.push(it.next().value);
const r = it.return(7);
log.push(r.value + ':' + r.done);
checkEval(log.join(','), "1,finally,7:true");

;__ce.end(undefined);
