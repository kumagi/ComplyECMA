/*---
description: jint ErrorMessageSlotTests::NoArgumentErrorInheritsEmptyMessage
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Error().message
;
checkEval(new Error().hasOwnProperty('message'), "false");

;__ce.end(undefined);
