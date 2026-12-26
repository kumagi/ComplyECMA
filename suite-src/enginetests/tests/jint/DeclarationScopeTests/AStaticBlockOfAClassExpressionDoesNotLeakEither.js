/*---
description: jint DeclarationScopeTests::AStaticBlockOfAClassExpressionDoesNotLeakEither
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var C = class { static { var q = 1; function qf() {} } }; checkEval(typeof q + ' ' + typeof qf, "undefined undefined");

;__ce.end(undefined);
