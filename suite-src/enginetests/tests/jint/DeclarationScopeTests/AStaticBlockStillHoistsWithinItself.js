/*---
description: jint DeclarationScopeTests::AStaticBlockStillHoistsWithinItself
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class C { static { C.v = h(); C.w = iv; function h() { return 7; } var iv; iv = 3; } } C.v + ',' + typeof C.w;
;
class D { static { function h() { return 7; } var iv = 3; D.v = h() + iv; } } checkEval(D.v, "10");

;__ce.end(undefined);
