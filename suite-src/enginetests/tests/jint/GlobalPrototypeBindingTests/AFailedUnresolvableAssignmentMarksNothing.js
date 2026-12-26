/*---
description: jint GlobalPrototypeBindingTests::AFailedUnresolvableAssignmentMarksNothing
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.preventExtensions(globalThis);
;
nope = 5;
;
checkEval(globalThis.hasOwnProperty('nope'), "false");
checkEval(typeof nope, "undefined");

;__ce.end(undefined);
