/*---
description: jint CatchBindingTests::FinallyRunsWhenACatchParameterDefaultInitializerThrows
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

const log = [];
try {
  try { throw {}; }
  catch ({ x = (() => { throw new RangeError('default'); })() }) { log.push('catch'); }
  finally { log.push('finally'); }
} catch (e) {
  log.push(e.constructor.name + ':' + e.message);
}
checkEval(log.join(','), "finally,RangeError:default");

;__ce.end(undefined);
