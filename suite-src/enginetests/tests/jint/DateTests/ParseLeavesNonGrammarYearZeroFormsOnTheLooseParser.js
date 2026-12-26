/*---
description: jint DateTests::ParseLeavesNonGrammarYearZeroFormsOnTheLooseParser
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Date(Date.parse('0000/01/01')).getUTCFullYear(), "2000");

;__ce.end(undefined);
