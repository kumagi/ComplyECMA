/*---
description: jint ErrorMessageSlotTests::CauseOptionMaterializesMessageThenCause
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var e = new Error('withcause', { cause: 42 });
;
checkEval(e.cause, "42");
checkEval(e.message, "withcause");
checkEval(Object.getOwnPropertyNames(e).join(','), "message,cause");

;__ce.end(undefined);
