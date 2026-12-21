/*---
description: lumen tests::proto_wrapper_exotics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Number.prototype == 0
;
checkEval(Number.prototype.valueOf(), "0");
checkEval(String.prototype == '', "true");
checkEval(String.prototype.length, "0");
checkEval(Boolean.prototype.valueOf(), "false");
checkEval(Number.prototype.toFixed(2), "0.00");
checkEval((5).toFixed(2), "5.00");
checkEval(new Number(7) == 7, "true");

;__ce.end(undefined);
