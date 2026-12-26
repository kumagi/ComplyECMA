/*---
description: jint CatchBindingTests::GeneratorRunsFinallyWhenTheCatchParameterThrowsAfterAYield
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

const log = [];
function* g() {
  try { throw {}; }
  catch ({ a = yield 1, b = (() => { throw new RangeError('after'); })() }) { log.push('catch'); }
  finally { log.push('finally'); }
}
const it = g();
log.push(it.next().value);
try { it.next(5); } catch (e) { log.push(e.constructor.name + ':' + e.message); }
log.push(it.next().done);
checkEval(log.join(','), "1,finally,RangeError:after,true");

;__ce.end(undefined);
