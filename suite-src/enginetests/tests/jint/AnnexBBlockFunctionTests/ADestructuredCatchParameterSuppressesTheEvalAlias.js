/*---
description: jint AnnexBBlockFunctionTests::ADestructuredCatchParameterSuppressesTheEvalAlias
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(function(){ eval('try { throw {}; } catch ({ f }) {{ function f(){} }}'); return typeof f; })()
;
checkEval((function(){ eval('try { throw 1; } catch (f) {{ function f(){} }}'); return typeof f; })(), "function");

;__ce.end(undefined);
