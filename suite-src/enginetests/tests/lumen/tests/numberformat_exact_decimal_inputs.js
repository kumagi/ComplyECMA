/*---
description: lumen tests::numberformat_exact_decimal_inputs
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(90071992547409910n).toLocaleString('en-US')
;
checkEval(new Intl.NumberFormat('en',{useGrouping:false,maximumFractionDigits:9}).format('9007200.256743991'), "9007200.256743991");

;__ce.end(undefined);
