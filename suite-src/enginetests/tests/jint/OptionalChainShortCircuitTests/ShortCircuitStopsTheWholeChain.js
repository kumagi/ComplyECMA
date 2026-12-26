/*---
description: jint OptionalChainShortCircuitTests::ShortCircuitStopsTheWholeChain
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
undefined?.a
;
null?.a?.b
;
var a; a?.()
;
null?.a['b']().c
;
null?.['a'].b()['c']
;
null?.()().a['b']
;
checkEval(({ a: { b: undefined } }).a.b?.()()(), "undefined");

;__ce.end(undefined);
