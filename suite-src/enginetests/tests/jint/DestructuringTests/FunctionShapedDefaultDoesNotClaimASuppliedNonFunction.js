/*---
description: jint DestructuringTests::FunctionShapedDefaultDoesNotClaimASuppliedNonFunction
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var { a = () => {} } = { a: 1 }; a
;
var caught = 'nothing';
try { var { a = () => {} } = { a: 1 }; } catch (e) { caught = 'caught'; }
checkEval(caught, "nothing");

;__ce.end(undefined);
