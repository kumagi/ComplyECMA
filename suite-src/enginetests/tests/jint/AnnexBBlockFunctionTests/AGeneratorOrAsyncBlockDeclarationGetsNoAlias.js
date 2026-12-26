/*---
description: jint AnnexBBlockFunctionTests::AGeneratorOrAsyncBlockDeclarationGetsNoAlias
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
(function(){ { function* f(){} } return typeof f; })()
;
checkAsync(function () {
return (function(){ { async function f(){} } return typeof f; })();
}, "undefined");

;__ce.end(undefined, $DONE);
