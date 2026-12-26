/*---
description: jint CatchBindingTests::AsyncFunctionRunsFinallyWhenTheCatchParameterThrowsAfterAnAwait
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("\nconst log = [];\nasync function f() {\n  try {\n    try { throw {}; }\n    catch ({ a = await 1, b = (() => { throw new RangeError('after'); })() }) { log.push('catch'); }\n    finally { log.push('finally'); }\n  } catch (e) {\n    log.push(e.constructor.name + ':' + e.message);\n  }\n  return log.join(',');\n}\nf();").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "finally,RangeError:after");

;__ce.end(undefined, $DONE);
