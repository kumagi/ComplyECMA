/*---
description: jint ParseIntPrecisionTests::EveryRadixReadsTheSameNumberForTheSameValue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(parseInt('ffffffffffffffff', 16) === parseInt('18446744073709551615')
&& parseInt('1111111111111111111111111111111111111111111111111111111111111111', 2) === parseInt('18446744073709551615')
&& parseInt('3w5e11264sgsf', 36) === parseInt('18446744073709551615')
&& parseInt('1777777777777777777777', 8) === parseInt('18446744073709551615'), "true");

;__ce.end(undefined);
