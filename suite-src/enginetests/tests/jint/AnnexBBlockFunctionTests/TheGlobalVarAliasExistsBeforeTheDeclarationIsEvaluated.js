/*---
description: jint AnnexBBlockFunctionTests::TheGlobalVarAliasExistsBeforeTheDeclarationIsEvaluated
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = {}; with (o) { var d = Object.getOwnPropertyDescriptor(this, 'f'); function f(){} } checkEval(String(d.value) + ',' + d.writable + ',' + d.enumerable + ',' + d.configurable, "undefined,true,true,false");

;__ce.end(undefined);
