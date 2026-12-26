/*---
description: jint WhiteSpaceDefinitionTests::ZeroWidthNoBreakSpacePadsABigInt
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var bom = String.fromCharCode(0xFEFF);
checkEval(BigInt(bom + '12') === BigInt(12) && BigInt(bom) === BigInt(0), "true");

;__ce.end(undefined);
