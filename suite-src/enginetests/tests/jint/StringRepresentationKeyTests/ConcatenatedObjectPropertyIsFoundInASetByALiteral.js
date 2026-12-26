/*---
description: jint StringRepresentationKeyTests::ConcatenatedObjectPropertyIsFoundInASetByALiteral
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = { p: 'a' }; o.p += 'b'; o.p += 'c'; checkEval(new Set(Object.values(o)).has('abc'), "true");

;__ce.end(undefined);
