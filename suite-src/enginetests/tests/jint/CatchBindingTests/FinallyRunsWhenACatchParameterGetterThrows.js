/*---
description: jint CatchBindingTests::FinallyRunsWhenACatchParameterGetterThrows
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

const log = [];
try {
  try { throw { get x() { throw 'getter'; } }; }
  catch ({ x }) { log.push('catch'); }
  finally { log.push('finally'); }
} catch (e) {
  log.push(e);
}
checkEval(log.join(','), "finally,getter");

;__ce.end(undefined);
