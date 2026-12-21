/*---
description: lumen tests::parser_early_errors_operators
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(-2) ** 2
;
var x=2; checkEval(String(x++ ** 2), "4");
checkEval(2 ** -1, "0.5");

;__ce.end(undefined);
