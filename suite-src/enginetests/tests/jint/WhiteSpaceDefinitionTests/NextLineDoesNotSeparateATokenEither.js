/*---
description: jint WhiteSpaceDefinitionTests::NextLineDoesNotSeparateATokenEither
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var nel = String.fromCharCode(0x85);
checkEval((function () { try { eval('var' + nel + 'x = 1;'); return false; } catch (e) { return e instanceof SyntaxError; } })(), "true");

;__ce.end(undefined);
