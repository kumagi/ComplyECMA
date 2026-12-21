/*---
description: go-quickjs TestNumberParsingMatchesV8
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([(-0).toExponential(), parseInt("0x"), parseInt("-0x"), parseInt("0x", 16),
		Number("0x1000000000000081"), Number("0x10000000000000800001"),
		Number("0b1" + "0".repeat(52) + "11"), parseInt("123456789012345678901234567890")].join(), "0e+0,NaN,NaN,NaN,1152921504606847200,7.555786372591434e+22,18014398509481988,1.2345678901234568e+29");

;__ce.end(undefined);
