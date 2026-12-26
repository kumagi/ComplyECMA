/*---
description: jint DeclarationScopeTests::AClassNameAtGlobalScopeAlreadyBlockedAnnexBHoisting
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class f { static tag = 'class'; } { function f() {} } checkEval(String(f.tag), "class");

;__ce.end(undefined);
