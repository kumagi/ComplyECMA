/*---
description: jint InOperatorKeyConversionTests::ASymbolOrObjectKeyConvertingToASymbolStaysASymbol
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = Symbol("k");
var a = []; a[s] = 1;
var key = { [Symbol.toPrimitive]() { return s; } };
checkEval((key in a) + " " + (s in a), "true true");

;__ce.end(undefined);
