/*---
description: jint GlobalPrototypeBindingTests::ProtoAssignmentAtGlobalScopeStillRunsTheInheritedSetter
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
__proto__ = { marker: 123 };
;
checkEval(Object.getPrototypeOf(globalThis).marker, "123");
checkEval(marker, "123");

;__ce.end(undefined);
