/*---
description: jint WhiteSpaceDefinitionTests::NextLineCannotPadABigInt
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var nel = String.fromCharCode(0x85);
(function (s) { try { BigInt(s); return false; } catch (e) { return e instanceof SyntaxError; } })(nel + '12')
;
var nel = String.fromCharCode(0x85);
checkEval((function (s) { try { BigInt(s); return false; } catch (e) { return e instanceof SyntaxError; } })(nel), "true");

;__ce.end(undefined);
