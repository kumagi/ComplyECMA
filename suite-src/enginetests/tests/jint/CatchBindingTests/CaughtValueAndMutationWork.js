/*---
description: jint CatchBindingTests::CaughtValueAndMutationWork
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
try { throw new Error('m1'); } catch (e) { e.message; }
;
try { throw 10; } catch (e) { e = e + 5; e; }
;
checkEval(evalText("try { throw undefined; } catch (e) { e === undefined; }"), "true");

;__ce.end(undefined);
