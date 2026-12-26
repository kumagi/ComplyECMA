/*---
description: jint NumericLiteralPrecisionTests::AWideRadixLiteralAgreesWithParseInt
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0x1F49E9EE4C1BCE961 === parseInt('1F49E9EE4C1BCE961', 16))
&& (0x1F49E9EE4C1BCE961 === Number('36073444770624366945'))
&& (0o1777777777777777777777777 === parseInt('1777777777777777777777777', 8))
&& (0b1111110101010110111011001100011110100011000000100101101011000110110000
      === parseInt('1111110101010110111011001100011110100011000000100101101011000110110000', 2)), "true");

;__ce.end(undefined);
