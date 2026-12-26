/*---
description: jint OptionalChainShortCircuitTests::DeleteOfAShortCircuitedChainIsTrue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
delete undefined?.foo
;
checkEval(delete null?.['foo'], "true");
checkEval(delete null?.(), "true");
checkEval(delete ({ a: { b: undefined } }).a?.b?.b, "true");

;__ce.end(undefined);
