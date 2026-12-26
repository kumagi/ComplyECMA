/*---
description: jint CatchBindingTests::NestedTryStatementsRunEveryFinallyWhenTheCatchParameterThrows
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

const log = [];
try {
  try {
    try { throw undefined; }
    catch ({ x }) { log.push('inner catch'); }
    finally { log.push('inner finally'); }
  } catch ({ y: { z } }) {
    log.push('middle catch');
  } finally {
    log.push('middle finally');
  }
} catch (e) {
  log.push(e.constructor.name);
}
checkEval(log.join(','), "inner finally,middle finally,TypeError");

;__ce.end(undefined);
