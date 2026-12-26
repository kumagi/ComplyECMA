/*---
description: jint ErrorMessageSlotTests::DeletingMessageMakesItInheritEmptyString
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var e = new Error('x'); delete e.message
;
checkEval(e.message, "");
checkEval(e.hasOwnProperty('message'), "false");

;__ce.end(undefined);
