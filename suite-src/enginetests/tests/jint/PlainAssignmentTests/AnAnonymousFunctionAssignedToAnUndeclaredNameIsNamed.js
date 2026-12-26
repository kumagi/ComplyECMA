/*---
description: jint PlainAssignmentTests::AnAnonymousFunctionAssignedToAnUndeclaredNameIsNamed
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
declared = undefined;
declared = function () {};
created = function () {};
arrow = () => {};
klass = class {};
checkEval(JSON.stringify([declared.name, created.name, arrow.name, klass.name]), "[\"declared\",\"created\",\"arrow\",\"klass\"]");

;__ce.end(undefined);
