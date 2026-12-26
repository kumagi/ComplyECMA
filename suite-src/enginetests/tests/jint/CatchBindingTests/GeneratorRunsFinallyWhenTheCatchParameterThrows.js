/*---
description: jint CatchBindingTests::GeneratorRunsFinallyWhenTheCatchParameterThrows
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

const log = [];
function* g() {
  try { yield 1; throw null; }
  catch ({ x }) { log.push('catch'); }
  finally { log.push('finally'); yield 2; }
}
const it = g();
log.push(it.next().value);
log.push(it.next().value);
try { it.next(); } catch (e) { log.push(e.constructor.name); }
checkEval(log.join(','), "1,finally,2,TypeError");

;__ce.end(undefined);
