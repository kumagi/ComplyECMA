/*---
description: jint RegExpBufferBoundaryTests::AreFoundByTheStringMethods
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval('a\nb\n'.replace(/^/gmu, '>'), ">a\n>b\n>");

;__ce.end(undefined);
