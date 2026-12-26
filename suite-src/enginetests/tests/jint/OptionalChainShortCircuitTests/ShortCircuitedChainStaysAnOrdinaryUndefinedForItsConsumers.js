/*---
description: jint OptionalChainShortCircuitTests::ShortCircuitedChainStaysAnOrdinaryUndefinedForItsConsumers
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof null?.a
;
checkEval(null?.a === undefined, "true");
String(null?.a)
;
checkEval(null?.a ?? 'fallback', "fallback");
checkEval(JSON.stringify({ x: null?.a }), "{}");
checkEval([null?.a].length, "1");
checkEval(({ undefined: 3 })?.[null?.a], "3");
checkEval(((x) => typeof x)(null?.a), "undefined");

;__ce.end(undefined);
