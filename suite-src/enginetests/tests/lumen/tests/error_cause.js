/*---
description: lumen tests::error_cause
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Error('m',{cause:42}).cause
;
checkEval('cause' in new Error('m'), "false");
checkEval(new TypeError('x',{cause:'y'}).cause, "y");
checkEval(new AggregateError([],'m',{cause:9}).cause, "9");
checkEval(Object.getOwnPropertyDescriptor(new Error('m',{cause:1}),'cause').enumerable, "false");
checkEval(new Error('m',{}).hasOwnProperty('cause'), "false");
new Error('m', {cause: undefined}).cause
;
checkEval(new Error('m', {cause: undefined}).hasOwnProperty('cause'), "true");

;__ce.end(undefined);
