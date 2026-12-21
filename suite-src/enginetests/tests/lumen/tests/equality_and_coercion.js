/*---
description: lumen tests::equality_and_coercion
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
1 == '1'
;
checkEval(1 === '1', "false");
checkEval(null == undefined, "true");
checkEval(NaN === NaN, "false");
checkEval(typeof 1, "number");
checkEval(typeof 'x', "string");
checkEval(typeof undefinedGlobalThing, "undefined");

;__ce.end(undefined);
