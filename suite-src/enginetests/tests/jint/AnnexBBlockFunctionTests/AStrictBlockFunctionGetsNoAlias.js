/*---
description: jint AnnexBBlockFunctionTests::AStrictBlockFunctionGetsNoAlias
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){ 'use strict'; { function f(){} } return typeof f; })(), "undefined");

;__ce.end(undefined);
