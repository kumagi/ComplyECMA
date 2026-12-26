/*---
description: jint ErrorMessageSlotTests::PreventExtensionsKeepsMessageReadableAndEnumerated
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var e = Object.preventExtensions(new Error('m'));
;
checkEval(e.message, "m");
checkEval(Object.getOwnPropertyNames(e).join(','), "message");
checkEval(Object.isFrozen(e), "false");

;__ce.end(undefined);
