/*---
description: jint CatchBindingTests::RethrowReusesValue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("try { try { throw 'inner'; } catch (e) { throw e; } } catch (e2) { e2; }"), "inner");

;__ce.end(undefined);
