/*---
description: jint CatchBindingTests::FinallyRunsWhenDestructuringTheCatchParameterThrows
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

const log = [];
try {
  try { throw null; }
  catch ({ x }) { log.push('catch'); }
  finally { log.push('finally'); }
} catch (e) {
  log.push(e.constructor.name);
}
checkEval(log.join(','), "finally,TypeError");

;__ce.end(undefined);
