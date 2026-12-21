/*---
description: lumen tests::parse_float_infinity_and_prefix
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String(parseFloat('Infinity'))
;
checkEval(String(parseFloat('-Infinity')), "-Infinity");
checkEval(String(parseFloat('+Infinity1')), "Infinity");
checkEval(String(parseFloat('1ex')), "1");
checkEval(String(parseFloat('1e2x')), "100");
checkEval(String(parseFloat('.5e')), "0.5");
checkEval(String(parseFloat('e10')), "NaN");
checkEval(String(parseFloat('-.')), "NaN");

;__ce.end(undefined);
