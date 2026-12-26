/*---
description: jint CatchBindingTests::SuspendingFinallyKeepsTheThrowOfAResumedCatchParameter
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

const log = [];
function* g() {
  try { throw {}; }
  catch ({ a = yield 1, b = (() => { throw new RangeError('after'); })() }) { log.push('catch'); }
  finally { log.push('finally'); yield 2; }
}
const it = g();
log.push(it.next().value);
log.push(it.next().value);
try { it.next(); } catch (e) { log.push(e.constructor.name + ':' + e.message); }
checkEval(log.join(','), "1,finally,2,RangeError:after");

;__ce.end(undefined);
