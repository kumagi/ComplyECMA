/*---
description: jint ArgumentsCacheBehaviorTests::DeletedMappedIndexStaysDeletedAfterParameterWrite
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){ function f(a){ var s=arguments; delete arguments[0]; a=9; return arguments.hasOwnProperty('0')+':'+arguments[0]; } return f(1); })(), "false:undefined");

;__ce.end(undefined);
