/*---
description: jint AnnexBBlockFunctionTests::TheVarAliasIsWrittenToTheVariableEnvironmentNotThroughTheScopeChain
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = { f: 'string-f' }; with (o) { function f(){ return 'fun-f'; } } checkEval(o.f + ',' + f(), "string-f,fun-f");

;__ce.end(undefined);
